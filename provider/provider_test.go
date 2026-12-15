package provider

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

const valid = `
id: example-shop
name: Example Shop
schema: 1
domains: [accounts.example.com, shop.example.com]
sign_in:
  url: https://accounts.example.com/login
  signed_in: "[data-testid=user-menu]"
key: number
steps:
  - navigate: https://shop.example.com/account/invoices
  - wait_for: table.invoices
  - extract:
      each: table.invoices tbody tr
      min: 1
      fields:
        number: { selector: "td:nth-child(1)" }
        date:   { selector: "td:nth-child(2)", type: date, format: "dd.MM.yyyy" }
        amount: { selector: "td:nth-child(3)", type: money }
        file:   { selector: "a.pdf", attr: href }
  - download: { from: file }
`

func TestParseAcceptsValidProvider(t *testing.T) {
	p, err := Parse([]byte(valid))
	if err != nil {
		t.Fatalf("Parse: %v", err)
	}
	if len(p.Steps) != 4 || p.Steps[2].Extract == nil || p.Steps[3].Download.From != "file" {
		t.Fatalf("steps decoded wrong: %+v", p.Steps)
	}
	if got := p.Steps[2].Extract.Fields["date"].Format; got != "dd.MM.yyyy" {
		t.Fatalf("date format = %q", got)
	}
}

func TestParseRejectsUnsafeOrBrokenProviders(t *testing.T) {
	tests := []struct {
		name, from, to, wantErr string
	}{
		{"navigate to a lookalike host",
			"https://shop.example.com/account/invoices", "https://shop.example.com.attacker.net/x",
			`host "shop.example.com.attacker.net" is not in domains`},
		{"navigate with the domain only in the path",
			"https://shop.example.com/account/invoices", "https://attacker.net/shop.example.com",
			`host "attacker.net" is not in domains`},
		{"navigate over plain http",
			"https://shop.example.com/account/invoices", "http://shop.example.com/account/invoices",
			"must be an absolute https URL"},
		{"credentials in a URL",
			"https://shop.example.com/account/invoices", "https://user:pw@shop.example.com/",
			"must be an absolute https URL"},
		{"template in a URL",
			"https://shop.example.com/account/invoices", "https://shop.example.com/?p={{ password }}",
			"must not contain templates"},
		{"sign-in page off domain",
			"https://accounts.example.com/login", "https://login.example.org/",
			`sign_in.url: host "login.example.org" is not in domains`},
		{"unknown step",
			"- wait_for: table.invoices", "- evaluate: document.cookie",
			`unknown step "evaluate"`},
		{"unknown key inside a step",
			"min: 1", "min: 1\n      script: x",
			"field script not found"},
		{"download from a missing field",
			"download: { from: file }", "download: { from: pdf }",
			`download.from "pdf" must name a field`},
		{"key that is never extracted",
			"key: number", "key: invoice_no",
			`key "invoice_no" must name an extracted field`},
		{"wildcard domain",
			"domains: [accounts.example.com, shop.example.com]", "domains: [accounts.example.com, shop.example.com, \"*.example.com\"]",
			`domain "*.example.com" must be a plain lowercase hostname`},
		{"unknown field type",
			"type: money", "type: currency",
			`type "currency" must be one of`},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if !strings.Contains(valid, tt.from) {
				t.Fatalf("fixture does not contain %q", tt.from)
			}
			_, err := Parse([]byte(strings.Replace(valid, tt.from, tt.to, 1)))
			if err == nil || !strings.Contains(err.Error(), tt.wantErr) {
				t.Fatalf("error = %v, want it to contain %q", err, tt.wantErr)
			}
		})
	}
}

func TestLoadDirKeepsValidProvidersAndReportsTheRest(t *testing.T) {
	dir := t.TempDir()
	write := func(folder, content string) {
		if err := os.MkdirAll(filepath.Join(dir, folder), 0o755); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(filepath.Join(dir, folder, "provider.yaml"), []byte(content), 0o644); err != nil {
			t.Fatal(err)
		}
	}
	write("example-shop", valid)
	write("zebra-mobile", strings.NewReplacer("example-shop", "zebra-mobile", "Example Shop", "Zebra Mobile").Replace(valid))
	write("broken", strings.Replace(valid, "id: example-shop", "id: broken\nscript: x", 1))
	write("renamed", valid)

	catalog, err := LoadDir(dir)

	if got := len(catalog.All()); got != 2 {
		t.Fatalf("valid providers = %d, want 2", got)
	}
	if catalog.All()[0].ID != "example-shop" || catalog.All()[1].ID != "zebra-mobile" {
		t.Fatalf("providers not sorted by name: %s, %s", catalog.All()[0].ID, catalog.All()[1].ID)
	}
	if _, ok := catalog.Get("zebra-mobile"); !ok {
		t.Fatal("Get(zebra-mobile) not found")
	}
	if _, ok := catalog.Get("broken"); ok {
		t.Fatal("Get(broken) found an invalid provider")
	}
	if err == nil || !strings.Contains(err.Error(), "field script not found") || !strings.Contains(err.Error(), `must match its folder "renamed"`) {
		t.Fatalf("error = %v, want both invalid providers reported", err)
	}
}

func TestParseRequiresExtractAndDownload(t *testing.T) {
	noDownload := strings.Replace(valid, "  - download: { from: file }\n", "", 1)
	_, err := Parse([]byte(noDownload))
	if err == nil || !strings.Contains(err.Error(), "must extract invoices and download them") {
		t.Fatalf("error = %v", err)
	}
}

func TestURLErrorsDoNotRepeatTheURL(t *testing.T) {
	for _, to := range []string{
		"https://ada:hunter2@shop.example.com/?token=s3cret",
		"https://shop.example.com/?token=s3cret&p={{ password }}",
		"http://shop.example.com/?token=s3cret",
	} {
		_, err := Parse([]byte(strings.Replace(valid, "https://shop.example.com/account/invoices", to, 1)))
		if err == nil || strings.Contains(err.Error(), "hunter2") || strings.Contains(err.Error(), "s3cret") {
			t.Errorf("%s: error = %v, want a rejection that leaves out the URL", to, err)
		}
	}
}

func TestLoadDirReportsAMissingDirectory(t *testing.T) {
	if _, err := LoadDir(filepath.Join(t.TempDir(), "missing")); err == nil {
		t.Fatal("LoadDir(missing directory) returned no error")
	}
	if _, err := LoadDir(filepath.Join("testdata", "..", "catalog.go")); err == nil {
		t.Fatal("LoadDir(file) returned no error")
	}

	catalog, err := LoadDir(t.TempDir())
	if err != nil || len(catalog.All()) != 0 {
		t.Fatalf("LoadDir(empty directory) = %d providers, %v; want none and no error", len(catalog.All()), err)
	}
}
