package services

import (
	"context"
	"log/slog"

	laravel "go.laravel.com"
	"go.laravel.com/config"

	"alcedo/provider"
)

type Services struct {
	Providers *provider.Catalog
}

func New(env *config.Env, app *laravel.App) Services {
	return Services{
		Providers: loadProviders(env.String("PROVIDERS_PATH", "../providers")),
	}
}

func From(ctx context.Context) *Services {
	return laravel.ServicesOf[*Services](ctx)
}

// loadProviders keeps the app running with the valid providers when some
// definitions are broken; CI rejects broken ones before they're merged...
func loadProviders(dir string) *provider.Catalog {
	catalog, err := provider.LoadDir(dir)
	if err != nil {
		slog.Error("Some providers are invalid and were skipped.", "dir", dir, "error", err)
	}
	return catalog
}
