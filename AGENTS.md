# Alcedo

Click-to-fetch invoice collection: a Laravel Go app (`app/`), a Go runner that drives a headless browser (`runner/`), a shared provider schema (`provider/`), and declarative provider definitions (`providers/`). The three Go modules form one Go workspace (`go.work`).

## Rules that hold everywhere

- Alcedo never stores a vendor password. Users sign in through the live view; only the browser session is kept, encrypted.
- The runner never talks to the database. It leases work and returns results over the app's internal API.
- Providers are data, not code. Add a step type to `provider/` only when no combination of the existing steps works, and keep every URL check exact-host.
- Domain logic that isn't about HTTP or models goes in plain Go packages that don't import `go.laravel.com`, so a framework upgrade touches only `app/`.

## Everything here is public

This repository is open source. Everything in it, including code, comments, docs, file and branch names, commit messages, pull request titles and descriptions, review comments, and issue text, is public and permanent. Write them for outside readers:

- Describe the change and its value to the project: what changed, why it matters for Alcedo's users or contributors, and what a reviewer must check. Nothing else.
- Leave out internal context: business decisions and their reasoning, other products or companies used as inspiration, people's names, customers, plans, and discussions that led to the change.
- Name and explain every choice on its own merits. Never describe a design, name, or behavior as modeled on another product, company, or person ("like X", "X-style", "the way X does it"), and never refer to the conversation that led to it ("as discussed", "per feedback"). Name things for what they are, such as `redesign-shadcn`.
- Leave out how the work was produced: no AI assistants, agents, editors, sandboxes, or local machine details, and no co-author or tool-attribution trailers.
- Open a pull request only for a change that is useful on its own. Fold fixes to unmerged work into that work instead of opening follow-ups, and keep one change per pull request.
- Follow the pull request template in `.github/pull_request_template.md` every time.

## Commands

- Provider schema: `cd provider && go test ./...`
- Runner: `cd runner && go vet ./... && go run . validate ../providers`
- App: see `app/AGENTS.md` (tests need PostgreSQL on 127.0.0.1)
