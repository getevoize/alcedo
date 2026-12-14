package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createConnectionsTable(ctx context.Context) error {
	return schema.Create(ctx, "connections", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("user_id").Constrained().CascadeOnDelete()
		table.String("provider")
		table.String("name")
		table.String("status").Default("sign_in_required")
		table.Timestamp("last_fetched_at").Nullable()
		table.Timestamps()

		table.Index("user_id", "name")
	})
}
