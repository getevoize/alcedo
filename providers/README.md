# Providers

One folder per vendor, named after the provider's `id`:

```
providers/<id>/
  provider.yaml    the definition, validated against provider/
  fixtures/        a scrubbed recording of one session
  expected.json    the invoices the fixture must produce
```

Check every provider with `go run ./runner validate providers` from the repository root.

A provider declares its `domains`, its `sign_in` page and a selector that is only present when signed in, the invoice `key`, and `steps` built from `navigate`, `click`, `wait_for`, `extract`, `download`, and `http`. Every URL must be HTTPS on one of the declared domains, matched exactly. Providers never contain credentials or login steps.
