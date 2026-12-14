# Alcedo

Click-to-fetch invoice collection: a Laravel Go app (`app/`), a Go runner that drives a headless browser (`runner/`), a shared provider schema (`provider/`), and declarative provider definitions (`providers/`). The three Go modules form one Go workspace (`go.work`).

## Rules that hold everywhere

- Alcedo never stores a vendor password. Users sign in through the live view; only the browser session is kept, encrypted.
- The runner never talks to the database. It leases work and returns results over the app's internal API.
- Providers are data, not code. Add a step type to `provider/` only when no combination of the existing steps works, and keep every URL check exact-host.
- Domain logic that isn't about HTTP or models goes in plain Go packages that don't import `go.laravel.com`, so a framework upgrade touches only `app/`.

## Commands

- Provider schema: `cd provider && go test ./...`
- Runner: `cd runner && go vet ./... && go run . validate ../providers`
- App: see `app/AGENTS.md` (tests need PostgreSQL on 127.0.0.1)
