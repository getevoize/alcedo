package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

// Connection makes a connection that needs a sign-in, with a user of its own.
var Connection = factory.New(func(_ *factory.Faker) models.Connection {
	return models.Connection{
		Provider: "example-shop",
		Name:     "Example Shop",
		Status:   models.ConnectionSignInRequired,
	}
}).For("user", User)
