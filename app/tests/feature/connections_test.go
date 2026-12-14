package feature_test

import (
	"fmt"
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/laraveltest"

	"alcedo/provider"

	"app/database/factories"
	"app/models"
	"app/services"
	"app/tests"
)

const exampleShop = `
id: example-shop
name: Example Shop
schema: 1
domains: [shop.example.com]
sign_in:
  url: https://shop.example.com/login
  signed_in: "#account"
key: number
steps:
  - navigate: https://shop.example.com/invoices
  - extract:
      each: tr
      fields:
        number: { selector: td }
        file: { selector: a, attr: href }
  - download: { from: file }
`

func withExampleShop(t *testing.T, client *laraveltest.Client) {
	t.Helper()
	p, err := provider.Parse([]byte(exampleShop))
	if err != nil {
		t.Fatal(err)
	}
	services.From(client.Context()).Providers = provider.NewCatalog(p)
}

func TestUsersSeeOnlyTheirOwnConnections(t *testing.T) {
	client := tests.New(t)
	withExampleShop(t, client)
	user := client.Create(factories.User)
	client.Create(factories.Connection.For("user", user), func(c *models.Connection) { c.Name = "Business" })
	client.Create(factories.Connection, func(c *models.Connection) { c.Name = "Someone else's" })

	client.ActingAs(&user).Get("/connections").
		AssertOK().
		AssertInertia("Connections/Index").
		AssertProp("connections.0.name", "Business").
		AssertProp("connections.0.provider_name", "Example Shop").
		AssertProp("connections.0.status", "sign_in_required").
		AssertPropMissing("connections.1")
}

func TestTheAddFormListsTheAvailableProviders(t *testing.T) {
	client := tests.New(t)
	withExampleShop(t, client)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/connections/create").
		AssertOK().
		AssertInertia("Connections/Create").
		AssertProp("providers", []map[string]string{{"id": "example-shop", "name": "Example Shop"}})
}

func TestAddingAConnectionDefaultsItsNameToTheProvider(t *testing.T) {
	client := tests.New(t)
	withExampleShop(t, client)
	user := client.Create(factories.User)

	client.ActingAs(&user).Post("/connections", url.Values{"provider": {"example-shop"}, "name": {""}}).
		AssertRedirect("/connections")

	client.AssertDatabaseHas("connections", db.Values{
		"user_id":  user.ID,
		"provider": "example-shop",
		"name":     "Example Shop",
		"status":   "sign_in_required",
	})
}

func TestAddingAConnectionKeepsAChosenName(t *testing.T) {
	client := tests.New(t)
	withExampleShop(t, client)
	user := client.Create(factories.User)

	client.ActingAs(&user).Post("/connections", url.Values{"provider": {"example-shop"}, "name": {"Business"}}).
		AssertRedirect("/connections")

	client.AssertDatabaseHas("connections", db.Values{"user_id": user.ID, "name": "Business"})
}

func TestAConnectionNeedsAKnownProvider(t *testing.T) {
	client := tests.New(t)
	withExampleShop(t, client)
	user := client.Create(factories.User)

	client.ActingAs(&user).Post("/connections", url.Values{"provider": {"made-up"}}).AssertInvalid("provider")

	client.AssertDatabaseCount("connections", 0)
}

func TestUsersCanRemoveTheirConnection(t *testing.T) {
	client := tests.New(t)
	connection := client.Create(factories.Connection)

	client.ActingAs(connection.User).Delete(fmt.Sprintf("/connections/%d", connection.ID)).
		AssertRedirect("/connections")

	client.AssertModelMissing(&connection)
}

func TestUsersCannotRemoveSomeoneElsesConnection(t *testing.T) {
	client := tests.New(t)
	connection := client.Create(factories.Connection)
	intruder := client.Create(factories.User)

	client.ActingAs(&intruder).Delete(fmt.Sprintf("/connections/%d", connection.ID)).AssertNotFound()

	client.AssertModelExists(&connection)
}
