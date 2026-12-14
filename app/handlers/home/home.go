package home

import (
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	if models.CurrentUser(r) == nil {
		return web.RedirectRoute("login")
	}

	return web.RedirectRoute("dashboard")
}
