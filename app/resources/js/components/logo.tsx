import { cn } from '@/lib/utils';

export function LogoMark({ className }: { className?: string }) {
    return (
        <span
            className={cn(
                'inline-flex size-6 items-center justify-center rounded-md bg-brand text-brand-foreground shadow-sm ring-1 ring-black/5',
                className,
            )}
        >
            <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
                <path
                    d="M2.5 11.5 8 3l5.5 8.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path d="M5.5 9h5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
        </span>
    );
}

export function Logo({ className }: { className?: string }) {
    return (
        <span className={cn('inline-flex items-center gap-2 text-sm font-semibold tracking-tight', className)}>
            <LogoMark />
            Alcedo
        </span>
    );
}
