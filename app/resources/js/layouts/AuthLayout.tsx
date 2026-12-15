import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { FlashToaster } from '@/components/flash-toaster';
import { LogoMark } from '@/components/logo';

export default function AuthLayout({
    title,
    description,
    children,
    footer,
}: {
    title: string;
    description: string;
    children: ReactNode;
    footer?: ReactNode;
}) {
    return (
        <>
            <Head title={title} />

            <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-12">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_oklch,var(--brand)_14%,transparent),transparent)]"
                />

                <main className="relative w-full max-w-[360px]">
                    <div className="mb-8 flex flex-col items-center gap-5 text-center">
                        <LogoMark className="size-10 rounded-xl [&_svg]:size-5" />
                        <div className="grid gap-1.5">
                            <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
                            <p className="text-sm text-muted-foreground">{description}</p>
                        </div>
                    </div>

                    {children}

                    {footer && <p className="mt-8 text-center text-sm text-muted-foreground">{footer}</p>}
                </main>
            </div>

            <FlashToaster />
        </>
    );
}
