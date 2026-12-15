```text
       ___
   .-'`   `'-.______________
  /    (o)    ______________>        /\        _                               _
 |          .'                      /  \      | |                             | |
 |         /                       / /\ \     | |                             | |
  \       |                       / /  \ \    | |    _____     _____      ____| |    _____
   \  \\\  \                     / /____\ \   | |   / ____|   / ___ \    / ___  |   / ___ \
    '. \\\  \                   |  ______  |  | |  | |       | |___| |  | |   | |  | |   | |
      '-.___ \                  | |      | |  | |  | |       |  _____/  | |   | |  | |   | |
         ||  `\                 | |      | |  | |  | |____   | |_____   | |___| |  | |___| |
         ||    `                |_|      |_|  |_|   \_____|   \______|   \______|   \_____/
~~~~~~~~~||~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
```

# Alcedo by evoize

![Status: alpha](https://img.shields.io/badge/status-alpha-orange)

> [!WARNING]
> Alcedo is in alpha. Features, the provider format, and the database schema can still change without notice, so don't rely on it for production bookkeeping yet.

Alcedo fetches invoices from vendor portals at the click of a button and hands them to the tools that do your bookkeeping, such as evoize. You sign in on the vendor's real page through a live view when your session has expired; Alcedo keeps only the session, never your password.

Coverage grows through providers: small declarative YAML files that say where a vendor's invoices are. Anyone can request a missing provider, an AI drafts it from a recorded session, and a human reviews it before it ships.

Alcedo is built on [Laravel Go](https://laravel.com/go), which is in beta.

## Layout

| Path | What it is |
| --- | --- |
| `app/` | The Laravel Go app: users, connections, sessions, invoices, destinations, and the UI |
| `runner/` | The Go runner that drives a headless browser on vendor sites |
| `provider/` | The provider schema and validation, shared by app and runner |
| `providers/` | One folder per vendor: `provider.yaml`, fixtures, and expected results |

The three Go modules form one Go workspace (`go.work`).

## Development

You need Go 1.27, Node.js, PostgreSQL, and the [Laravel CLI](https://laravel.com/go/docs/installation).

```shell
cd app && cp .env.example .env && laravel key:generate && laravel migrate && laravel dev
go test ./provider/... ./runner/... ./app/...
go run ./runner validate providers
```

## License

Copyright (C) 2026 evoize

Alcedo is free software: you can redistribute it and modify it under the terms of the [GNU Affero General Public License, version 3](LICENSE). If you run a modified version of Alcedo for others over a network, you must offer them its source code.

`app/` started from Laravel's MIT-licensed application starter; its notice is in [`app/LICENSE-laravel-starter.md`](app/LICENSE-laravel-starter.md).
