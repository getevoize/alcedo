export interface SharedProps {
    [key: string]: unknown;
    name: string;
    user: { name: string; email: string } | null;
}

export type ConnectionStatus = 'ok' | 'sign_in_required' | 'layout_changed' | 'vendor_unavailable';
