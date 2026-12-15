import { cn } from '@/lib/utils';

const hues = [230, 155, 25, 290, 70, 190, 340, 110];

function hueFor(id: string) {
    let hash = 0;
    for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    return hues[hash % hues.length];
}

export function ProviderIcon({ id, name, className }: { id: string; name: string; className?: string }) {
    const hue = hueFor(id);

    return (
        <span
            aria-hidden
            className={cn(
                'inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ring-1 ring-inset',
                className,
            )}
            style={{
                backgroundColor: `oklch(0.62 0.13 ${hue} / 0.12)`,
                color: `oklch(0.55 0.14 ${hue})`,
                ['--tw-ring-color' as string]: `oklch(0.62 0.13 ${hue} / 0.2)`,
            }}
        >
            {name.slice(0, 1).toUpperCase()}
        </span>
    );
}
