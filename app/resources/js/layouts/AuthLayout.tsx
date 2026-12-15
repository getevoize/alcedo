import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { Wordmark } from '../components/ui';

export default function AuthLayout({
    title,
    description,
    children,
}: {
    title: string;
    description: string;
    children: ReactNode;
}) {
    return (
        <>
            <Head title={title} />

            <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-gray-50 px-6 py-12">
                <Wordmark />

                <main className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                    <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
                    <p className="mt-1 mb-6 text-sm text-gray-500">{description}</p>
                    {children}
                </main>
            </div>
        </>
    );
}
