import { Link } from '@inertiajs/react';
import { MoreHorizontal, Plug, Plus, Trash2 } from 'lucide-react';
import { useState, type ReactNode } from 'react';

import { ConnectionStatus } from '@/components/connection-status';
import { ProviderIcon } from '@/components/provider-icon';
import { RemoveConnectionDialog } from '@/components/remove-connection';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import AppLayout from '@/layouts/AppLayout';
import type { Connection } from '@/types';

export default function Index({ connections }: { connections: Connection[] }) {
    const addButton = (
        <Button size="sm" asChild>
            <Link href="/connections/create">
                <Plus />
                Add connection
            </Link>
        </Button>
    );

    return (
        <AppLayout title="Connections" actions={connections.length > 0 && addButton}>
            {connections.length === 0 ? (
                <EmptyState action={addButton} />
            ) : (
                <div className="grid gap-3">
                    <p className="text-xs font-medium text-muted-foreground">
                        {connections.length} {connections.length === 1 ? 'connection' : 'connections'}
                    </p>
                    <ul className="divide-y overflow-hidden rounded-xl border bg-card shadow-xs">
                        {connections.map((connection) => (
                            <ConnectionRow key={connection.id} connection={connection} />
                        ))}
                    </ul>
                </div>
            )}
        </AppLayout>
    );
}

function EmptyState({ action }: { action: ReactNode }) {
    return (
        <div className="flex flex-col items-center rounded-xl border border-dashed px-6 py-20 text-center">
            <span className="mb-5 inline-flex size-11 items-center justify-center rounded-xl border bg-card shadow-xs">
                <Plug className="size-5 text-muted-foreground" />
            </span>
            <h2 className="text-sm font-semibold">No connections yet</h2>
            <p className="mt-1.5 mb-6 max-w-xs text-sm text-muted-foreground">
                Connect each vendor account you get invoices from. You sign in on the vendor's own page; Alcedo never
                stores your password.
            </p>
            {action}
        </div>
    );
}

function ConnectionRow({ connection }: { connection: Connection }) {
    const [confirming, setConfirming] = useState(false);

    return (
        <li className="relative transition-colors hover:bg-accent/40">
            <div className="flex items-center gap-3 px-4 py-3">
                <Link
                    href={`/connections/${connection.id}`}
                    className="flex min-w-0 flex-1 items-center gap-3 after:absolute after:inset-0"
                >
                    <ProviderIcon id={connection.provider} name={connection.provider_name} />
                    <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{connection.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{connection.provider_name}</span>
                    </span>
                </Link>

                <span className="hidden text-xs text-muted-foreground tabular-nums md:block">
                    {connection.last_fetched_at
                        ? `Fetched ${new Date(connection.last_fetched_at).toLocaleDateString()}`
                        : 'Never fetched'}
                </span>

                <span className="hidden sm:block">
                    <ConnectionStatus status={connection.status} />
                </span>

                <div className="relative flex items-center gap-0.5">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="size-7 text-muted-foreground"
                                aria-label={`Actions for ${connection.name}`}
                            >
                                <MoreHorizontal />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuItem variant="destructive" onSelect={() => setConfirming(true)}>
                                <Trash2 />
                                Remove
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            <RemoveConnectionDialog connection={connection} open={confirming} onOpenChange={setConfirming} />
        </li>
    );
}
