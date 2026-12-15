export interface SharedProps {
    [key: string]: unknown;
    name: string;
    user: { name: string; email: string } | null;
}

export type ConnectionStatus = 'ok' | 'sign_in_required' | 'layout_changed' | 'vendor_unavailable';

export interface Connection {
    id: number;
    name: string;
    provider: string;
    provider_name: string;
    status: ConnectionStatus;
    last_fetched_at: string | null;
}
