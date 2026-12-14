import { Head, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { Wordmark } from '../components/ui';
import type { SharedProps } from '../types';

export default function AppLayout({
    title,
    actions,
    children,
}: {
    title: string;
    actions?: ReactNode;
    children: ReactNode;
}) {
    const { props, flash } = usePage<SharedProps>();
    const toast = flash?.toast;

    return (
        <>
            <Head title={title} />

            <div className="min-h-screen bg-gray-50">
                <header className="border-b border-gray-200 bg-white">
                    <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-4">
                        <Link href="/connections">
                            <Wordmark />
                        </Link>

                        <div className="flex items-center gap-4 text-sm">
                            <span className="hidden text-gray-500 sm:inline">{props.user?.email}</span>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="font-medium text-gray-700 hover:text-gray-900"
                            >
                                Sign out
                            </Link>
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-4xl px-6 py-10">
                    {typeof toast === 'string' && (
                        <p
                            role="status"
                            className="mb-6 rounded-md border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900"
                        >
                            {toast}
                        </p>
                    )}

                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
                        {actions}
                    </div>

                    {children}
                </main>
            </div>
        </>
    );
}
