package feature_test

import (
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestGuestsAreSentToSignIn(t *testing.T) {
	client := tests.New(t)

	client.Get("/").AssertRedirect("/login")
	client.Get("/connections").AssertRedirect("/login")
	client.Get("/connections/create").AssertRedirect("/login")
}

func TestSignedInUsersGoStraightToTheirConnections(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/").AssertRedirect("/connections")
	client.ActingAs(&user).Get("/login").AssertRedirect("/connections")
}

func TestPeopleCanRegisterAndAreSignedIn(t *testing.T) {
	client := tests.New(t)

	client.Post("/register", url.Values{
		"name":                  {"Ada Lovelace"},
		"email":                 {"Ada@Example.com"},
		"password":              {"correct horse battery"},
		"password_confirmation": {"correct horse battery"},
	}).AssertRedirect("/connections").AssertAuthenticated()

	user, err := model.Query[models.User]().Where("email", "=", "ada@example.com").First(client.Context())
	if err != nil {
		t.Fatalf("registered user not found by lowercased email: %v", err)
	}
	if user.Password == "correct horse battery" {
		t.Fatal("password was stored in plain text")
	}
}

func TestRegistrationRejectsTakenEmailsAndShortPasswords(t *testing.T) {
	client := tests.New(t)
	client.Create(factories.User, func(u *models.User) { u.Email = "taken@example.com" })

	client.Post("/register", url.Values{
		"name":                  {"Someone"},
		"email":                 {"taken@example.com"},
		"password":              {"short"},
		"password_confirmation": {"short"},
	}).AssertInvalid("email", "password").AssertGuest()

	client.AssertDatabaseCount("users", 1)
}

func TestUsersCanSignInAndOut(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Post("/login", url.Values{"email": {user.Email}, "password": {"password"}}).
		AssertRedirect("/connections").
		AssertAuthenticatedAs(&user)

	client.Post("/logout", nil).AssertRedirect("/login").AssertGuest()
	client.Get("/connections").AssertRedirect("/login")
}

func TestAWrongPasswordDoesNotSignIn(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Post("/login", url.Values{"email": {user.Email}, "password": {"wrong password"}}).
		AssertInvalid("email").
		AssertGuest()
}

func TestSignInIsThrottledAfterFiveFailures(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	for range 5 {
		client.Post("/login", url.Values{"email": {user.Email}, "password": {"wrong password"}}).AssertGuest()
	}

	client.Post("/login", url.Values{"email": {user.Email}, "password": {"password"}}).
		AssertInvalidMessage("email", "Too many sign-in attempts").
		AssertGuest()

	client.AssertDatabaseHas("users", db.Values{"id": user.ID})
}
