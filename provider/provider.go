// Package provider loads and validates provider definitions: declarative YAML
// files that say where a vendor's sign-in page is, how to recognize a
// signed-in page, and how to find and download invoices. Providers contain no
// credentials and no login steps; the user signs in through the live view.
package provider

import (
	"bytes"
	"errors"
	"fmt"
	"net/url"
	"regexp"
	"slices"
	"strings"

	"go.yaml.in/yaml/v3"
)

const SchemaVersion = 1

type Provider struct {
	ID      string   `yaml:"id"`
	Name    string   `yaml:"name"`
	Schema  int      `yaml:"schema"`
	Domains []string `yaml:"domains"`
	SignIn  SignIn   `yaml:"sign_in"`
	Key     string   `yaml:"key"`
	Steps   []Step   `yaml:"steps"`
}

type SignIn struct {
	URL      string `yaml:"url"`
	SignedIn string `yaml:"signed_in"`
}

// Step is exactly one of the allowed actions; the YAML key names the action.
type Step struct {
	Navigate string
	Click    string
	WaitFor  string
	Extract  *Extract
	Download *Download
	HTTP     *HTTP
}

type Extract struct {
	Each   string           `yaml:"each"`
	Min    int              `yaml:"min"`
	Fields map[string]Field `yaml:"fields"`
}

type Field struct {
	Selector string `yaml:"selector"`
	Attr     string `yaml:"attr"`
	Format   string `yaml:"format"`
	Type     string `yaml:"type"`
}

type Download struct {
	From string `yaml:"from"`
}

type HTTP struct {
	Method string `yaml:"method"`
	URL    string `yaml:"url"`
}

func (s *Step) UnmarshalYAML(node *yaml.Node) error {
	if node.Kind != yaml.MappingNode || len(node.Content) != 2 {
		return fmt.Errorf("line %d: a step must have exactly one action", node.Line)
	}

	name, value := node.Content[0].Value, node.Content[1]
	strict := func(out any) error {
		var buf bytes.Buffer
		if err := yaml.NewEncoder(&buf).Encode(value); err != nil {
			return err
		}
		dec := yaml.NewDecoder(&buf)
		dec.KnownFields(true)
		if err := dec.Decode(out); err != nil {
			return fmt.Errorf("line %d: %s: %w", node.Line, name, err)
		}
		return nil
	}

	switch name {
	case "navigate":
		return strict(&s.Navigate)
	case "click":
		return strict(&s.Click)
	case "wait_for":
		return strict(&s.WaitFor)
	case "extract":
		s.Extract = &Extract{}
		return strict(s.Extract)
	case "download":
		s.Download = &Download{}
		return strict(s.Download)
	case "http":
		s.HTTP = &HTTP{}
		return strict(s.HTTP)
	default:
		return fmt.Errorf("line %d: unknown step %q", node.Line, name)
	}
}

// Parse decodes a provider definition, rejecting unknown keys, and validates it.
func Parse(data []byte) (*Provider, error) {
	dec := yaml.NewDecoder(bytes.NewReader(data))
	dec.KnownFields(true)

	var p Provider
	if err := dec.Decode(&p); err != nil {
		return nil, err
	}
	if err := p.Validate(); err != nil {
		return nil, err
	}
	return &p, nil
}

var (
	idPattern       = regexp.MustCompile(`^[a-z0-9]+(-[a-z0-9]+)*$`)
	hostnamePattern = regexp.MustCompile(`^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$`)
	fieldTypes      = []string{"", "text", "date", "money"}
	httpMethods     = []string{"GET", "POST"}
)

// Validate reports every problem at once, so one CI run shows a contributor
// everything to fix.
func (p *Provider) Validate() error {
	var errs []error
	fail := func(format string, args ...any) { errs = append(errs, fmt.Errorf(format, args...)) }

	if !idPattern.MatchString(p.ID) {
		fail("id %q must be lowercase letters, digits, and dashes", p.ID)
	}
	if strings.TrimSpace(p.Name) == "" {
		fail("name is required")
	}
	if p.Schema != SchemaVersion {
		fail("schema must be %d", SchemaVersion)
	}
	if len(p.Domains) == 0 {
		fail("domains must list at least one host")
	}
	for _, d := range p.Domains {
		if !hostnamePattern.MatchString(d) {
			fail("domain %q must be a plain lowercase hostname", d)
		}
	}

	checkURL := func(where, raw string) {
		if err := p.checkURL(raw); err != nil {
			fail("%s: %v", where, err)
		}
	}

	checkURL("sign_in.url", p.SignIn.URL)
	if strings.TrimSpace(p.SignIn.SignedIn) == "" {
		fail("sign_in.signed_in is required")
	}

	if len(p.Steps) == 0 {
		fail("steps must not be empty")
	}

	fields := map[string]bool{}
	var extracts, downloads int
	for i, s := range p.Steps {
		where := fmt.Sprintf("steps[%d]", i)
		switch {
		case s.Navigate != "":
			checkURL(where+".navigate", s.Navigate)
		case s.Click != "", s.WaitFor != "":
		case s.Extract != nil:
			extracts++
			if s.Extract.Each == "" {
				fail("%s.extract.each is required", where)
			}
			if s.Extract.Min < 0 {
				fail("%s.extract.min must not be negative", where)
			}
			if len(s.Extract.Fields) == 0 {
				fail("%s.extract.fields must not be empty", where)
			}
			for name, f := range s.Extract.Fields {
				if f.Selector == "" {
					fail("%s.extract.fields.%s.selector is required", where, name)
				}
				if !slices.Contains(fieldTypes, f.Type) {
					fail("%s.extract.fields.%s.type %q must be one of text, date, money", where, name, f.Type)
				}
				fields[name] = true
			}
		case s.Download != nil:
			downloads++
			if !fields[s.Download.From] {
				fail("%s.download.from %q must name a field extracted in an earlier step", where, s.Download.From)
			}
		case s.HTTP != nil:
			if !slices.Contains(httpMethods, s.HTTP.Method) {
				fail("%s.http.method %q must be GET or POST", where, s.HTTP.Method)
			}
			checkURL(where+".http.url", s.HTTP.URL)
		default:
			fail("%s must not be empty", where)
		}
	}

	if extracts == 0 || downloads == 0 {
		fail("steps must extract invoices and download them")
	}
	if !fields[p.Key] {
		fail("key %q must name an extracted field", p.Key)
	}

	return errors.Join(errs...)
}

// checkURL allows only HTTPS URLs on a declared domain. Hosts match exactly,
// never by suffix, so accounts.example.com.attacker.net can't pass for
// accounts.example.com. Template syntax is rejected because nothing secret
// may ever be placed in a URL. Errors never repeat the URL, because it can
// carry credentials or tokens and these errors end up in logs.
func (p *Provider) checkURL(raw string) error {
	if strings.Contains(raw, "{{") {
		return errors.New("URL must not contain templates")
	}
	u, err := url.Parse(raw)
	if err != nil || u.Scheme != "https" || u.Host == "" || u.User != nil {
		return errors.New("URL must be an absolute https URL without credentials")
	}
	if !slices.Contains(p.Domains, u.Hostname()) || u.Port() != "" {
		return fmt.Errorf("host %q is not in domains", u.Host)
	}
	return nil
}
