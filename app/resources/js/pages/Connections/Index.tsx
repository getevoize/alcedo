import { Link } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';
import type { ConnectionStatus } from '../../types';

interface Connection {
    id: number;
    name: string;
    provider: string;
    provider_name: string;
    status: ConnectionStatus;
    last_fetched_at: string | null;
}

const statuses: Record<ConnectionStatus, { label: string; tone: string }> = {
    ok: { label: 'Up to date', tone: 'bg-emerald-50 text-emerald-800 ring-emerald-600/20' },
    sign_in_required: { label: 'Sign-in required', tone: 'bg-amber-50 text-amber-800 ring-amber-600/20' },
    layout_changed: { label: 'Provider needs an update', tone: 'bg-red-50 text-red-800 ring-red-600/20' },
    vendor_unavailable: { label: 'Vendor unavailable', tone: 'bg-gray-100 text-gray-700 ring-gray-500/20' },
};

export default function Index({ connections }: { connections: Connection[] }) {
    const addButton = (
        <Link
            href="/connections/create"
            className="inline-flex items-center rounded-md bg-sky-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-sky-800"
        >
            Add connection
        </Link>
    );

    return (
        <AppLayout title="Connections" actions={connections.length > 0 && addButton}>
            {connections.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
                    <h2 className="text-base font-semibold text-gray-900">No connections yet</h2>
                    <p className="mx-auto mt-1 mb-6 max-w-sm text-sm text-gray-500">
                        Add a connection for each vendor account you get invoices from. You sign in on the vendor's own
                        page; Alcedo never stores your password.
                    </p>
                    {addButton}
                </div>
            ) : (
                <ul className="divide-y divide-gray-200 overflow-hidden rounded-xl border border-gray-200 bg-white">
                    {connections.map((connection) => (
                        <ConnectionRow key={connection.id} connection={connection} />
                    ))}
                </ul>
            )}
        </AppLayout>
    );
}

function ConnectionRow({ connection }: { connection: Connection }) {
    const status = statuses[connection.status];

    return (
        <li className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div className="min-w-0">
                <p className="truncate font-medium text-gray-900">{connection.name}</p>
                <p className="text-sm text-gray-500">
                    {connection.provider_name}
                    {' · '}
                    {connection.last_fetched_at
                        ? `Last fetched ${new Date(connection.last_fetched_at).toLocaleDateString()}`
                        : 'Never fetched'}
                </p>
            </div>

            <div className="flex items-center gap-3">
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${status.tone}`}>
                    {status.label}
                </span>
                <Link
                    href={`/connections/${connection.id}`}
                    method="delete"
                    as="button"
                    preserveScroll
                    onBefore={() => confirm(`Remove ${connection.name}? Its saved session is deleted too.`)}
                    className="text-sm font-medium text-gray-500 hover:text-red-700"
                >
                    Remove
                </Link>
            </div>
        </li>
    );
}
