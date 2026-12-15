package provider

import (
	"cmp"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"slices"
)

// Catalog holds the valid providers from a providers directory, sorted by name.
type Catalog struct {
	providers []*Provider
}

// NewCatalog builds a catalog from already parsed providers.
func NewCatalog(providers ...*Provider) *Catalog {
	sorted := slices.Clone(providers)
	slices.SortFunc(sorted, func(a, b *Provider) int { return cmp.Compare(a.Name, b.Name) })
	return &Catalog{providers: sorted}
}

// LoadDir reads every <dir>/<id>/provider.yaml. It returns a catalog of the
// valid providers together with an error describing every invalid one, so a
// single broken definition doesn't take the others down.
func LoadDir(dir string) (*Catalog, error) {
	if info, err := os.Stat(dir); err != nil {
		return NewCatalog(), err
	} else if !info.IsDir() {
		return NewCatalog(), fmt.Errorf("%s is not a directory", dir)
	}
	files, err := filepath.Glob(filepath.Join(dir, "*", "provider.yaml"))
	if err != nil {
		return NewCatalog(), err
	}

	var valid []*Provider
	var errs []error
	for _, file := range files {
		p, err := parseFile(file)
		if err != nil {
			errs = append(errs, fmt.Errorf("%s:\n%w", file, err))
			continue
		}
		if folder := filepath.Base(filepath.Dir(file)); p.ID != folder {
			errs = append(errs, fmt.Errorf("%s: id %q must match its folder %q", file, p.ID, folder))
			continue
		}
		valid = append(valid, p)
	}

	return NewCatalog(valid...), errors.Join(errs...)
}

func parseFile(file string) (*Provider, error) {
	data, err := os.ReadFile(file)
	if err != nil {
		return nil, err
	}
	return Parse(data)
}

func (c *Catalog) All() []*Provider {
	return c.providers
}

func (c *Catalog) Get(id string) (*Provider, bool) {
	i := slices.IndexFunc(c.providers, func(p *Provider) bool { return p.ID == id })
	if i < 0 {
		return nil, false
	}
	return c.providers[i], true
}
