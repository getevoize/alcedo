package models

import "time"

// Connection is one user's account at one vendor, fetched by one provider.
type Connection struct {
	ID            int64            `json:"id"`
	UserID        int64            `json:"user_id"`
	Provider      string           `json:"provider"`
	Name          string           `json:"name"`
	Status        ConnectionStatus `json:"status" db:",default"`
	LastFetchedAt *time.Time       `json:"last_fetched_at"`
	CreatedAt     time.Time        `json:"created_at"`
	UpdatedAt     time.Time        `json:"updated_at"`

	User *User `json:"user,omitzero" model:"belongs_to"`
}

type ConnectionStatus string

const (
	ConnectionOK                ConnectionStatus = "ok"
	ConnectionSignInRequired    ConnectionStatus = "sign_in_required"
	ConnectionLayoutChanged     ConnectionStatus = "layout_changed"
	ConnectionVendorUnavailable ConnectionStatus = "vendor_unavailable"
)
