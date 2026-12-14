# Contributing to Alcedo

Thanks for helping. The most useful contribution is a provider for a vendor you use; fixes and features are welcome too.

Alcedo is licensed under the [AGPL-3.0](LICENSE). By opening a pull request, you agree that your contribution is licensed under the same terms.

## Set up your machine

You need Go 1.27 or newer, Node.js LTS, Git, PostgreSQL, and the Laravel CLI:

```shell
curl -fsSL https://laravel.com/install.sh | sh
```

The app connects to PostgreSQL as the user `postgres`. Homebrew and Postgres.app create a user named after your login instead, so create the role once:

```shell
createuser -h 127.0.0.1 -s postgres
```

Then start the app:

```shell
cd app
cp .env.example .env
laravel key:generate
npm install
laravel migrate
laravel dev
```

The app runs at http://127.0.0.1:8000 and reloads when you change Go or frontend files.

## Before you open a pull request

Run the same checks as CI, from the repository root:

```shell
gofmt -l app provider runner
go vet ./app/... ./provider/... ./runner/...
go test ./app/... ./provider/... ./runner/...
go run ./runner validate providers
(cd app && npm run check && npm run types:check)
```

Keep each pull request to one change, and fill in every section of the template: what changed, why, where a reviewer needs to look closely, and how to test it. Write commit messages that say what changed and why in plain words.

Commit messages, pull requests, and issues are public and permanent. Describe the change and why it matters for the project, and leave out internal discussions, unrelated context, and personal details.

## Reviews

Every pull request runs tests, a dependency audit, and CodeQL. A maintainer reviews and merges it. Maintainers can also request an AI review by adding the `ai:review` label; the label is removed when the review is posted, so adding it again requests a fresh one. The AI review is a second opinion, not an approval.

## Adding a provider

A provider is a YAML file in `providers/<id>/provider.yaml` that says where the vendor's sign-in page is, how to recognize a signed-in page, and how to find and download invoices. `providers/README.md` describes the format. Providers never contain passwords, login steps, or personal data, and every URL must be HTTPS on a domain the provider declares.

1. Open a "Missing provider" issue, or pick one.
2. Record one session on the vendor's site and scrub it of personal data. (The recorder is not built yet; until then, write the provider by hand from the vendor's pages.)
3. Add `provider.yaml`, the scrubbed fixture, and `expected.json`.
4. Run `go run ./runner validate providers` and open a pull request.

## Security

Never put passwords, sessions, tokens, or personal data in issues, pull requests, fixtures, logs, or screenshots. Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md).
