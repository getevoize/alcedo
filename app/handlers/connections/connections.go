package connections

import (
	"cmp"
	"context"
	"time"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/services"
)

type NewConnection struct {
	Provider string  `json:"provider"`
	Name     *string `json:"name"`
}

func (f *NewConnection) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Provider, rule.Required, rule.Func(func(ctx context.Context, field validation.Field) error {
			if _, ok := services.From(ctx).Providers.Get(field.String()); !ok {
				return field.Fail("Choose a provider from the list.")
			}
			return nil
		})),
		rule.Field(&f.Name, rule.Max(100)),
	)
}

type connectionRow struct {
	ID            int64                   `json:"id"`
	Name          string                  `json:"name"`
	Provider      string                  `json:"provider"`
	ProviderName  string                  `json:"provider_name"`
	Status        models.ConnectionStatus `json:"status"`
	LastFetchedAt *time.Time              `json:"last_fetched_at"`
}

type providerOption struct {
	ID   string `json:"id"`
	Name string `json:"name"`
}

func Index(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	connections, err := model.Related[models.Connection](user, "connections").
		OrderBy("name").
		OrderBy("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	catalog := services.From(r).Providers
	rows := make([]connectionRow, 0, len(connections))
	for _, c := range connections {
		providerName := c.Provider
		if p, ok := catalog.Get(c.Provider); ok {
			providerName = p.Name
		}
		rows = append(rows, connectionRow{
			ID:            c.ID,
			Name:          c.Name,
			Provider:      c.Provider,
			ProviderName:  providerName,
			Status:        c.Status,
			LastFetchedAt: c.LastFetchedAt,
		})
	}

	return inertia.Render("Connections/Index", inertia.Props{"connections": rows})
}

func Create(r *web.Request) *web.Response {
	providers := services.From(r).Providers.All()

	options := make([]providerOption, 0, len(providers))
	for _, p := range providers {
		options = append(options, providerOption{ID: p.ID, Name: p.Name})
	}

	return inertia.Render("Connections/Create", inertia.Props{"providers": options})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[NewConnection]()
	if err != nil {
		return web.Fail(err)
	}

	p, _ := services.From(r).Providers.Get(form.Provider)

	connection := models.Connection{
		UserID:   models.CurrentUser(r).ID,
		Provider: p.ID,
		Name:     cmp.Or(deref(form.Name), p.Name),
	}
	if err := model.Create(r, &connection); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", connection.Name+" was added.")

	return web.RedirectRoute("dashboard")
}

func Destroy(r *web.Request) *web.Response {
	connection, err := model.Related[models.Connection](models.CurrentUser(r), "connections").FromRoute(r, "connection")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &connection); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", connection.Name+" was removed.")

	return web.RedirectRoute("dashboard")
}

func deref(s *string) string {
	if s == nil {
		return ""
	}
	return *s
}
