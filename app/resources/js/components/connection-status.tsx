import { cn } from '@/lib/utils';
import type { ConnectionStatus as Status } from '@/types';

const statuses: Record<Status, { label: string; dot: string }> = {
    ok: { label: 'Up to date', dot: 'bg-success' },
    sign_in_required: { label: 'Sign-in required', dot: 'bg-warning' },
    layout_changed: { label: 'Provider needs an update', dot: 'bg-destructive' },
    vendor_unavailable: { label: 'Vendor unavailable', dot: 'bg-muted-foreground' },
};

export function ConnectionStatus({ status }: { status: Status }) {
    const { label, dot } = statuses[status];

    return (
        <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-2 py-0.5 text-xs font-medium text-muted-foreground">
            <span className={cn('size-1.5 rounded-full', dot)} />
            {label}
        </span>
    );
}
