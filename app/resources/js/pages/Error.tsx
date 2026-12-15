import { Head, Link } from '@inertiajs/react';

import { LogoMark } from '@/components/logo';
import { Button } from '@/components/ui/button';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <>
            <Head title={`${error.status}`} />
            <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
                <LogoMark className="size-9 rounded-xl opacity-80" />
                <div className="grid gap-1.5">
                    <p className="font-mono text-sm text-muted-foreground">{error.status}</p>
                    <h1 className="text-lg font-semibold tracking-tight">{error.message}</h1>
                </div>
                <Button variant="outline" size="sm" asChild>
                    <Link href="/">Back to Alcedo</Link>
                </Button>
            </div>
        </>
    );
}
