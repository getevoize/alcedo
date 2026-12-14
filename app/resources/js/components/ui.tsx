import type { ComponentProps, ReactNode } from 'react';

export function Field({
    label,
    error,
    hint,
    children,
}: {
    label: string;
    error?: string;
    hint?: string;
    children: ReactNode;
}) {
    return (
        <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-gray-900">{label}</span>
            {children}
            {hint && !error && <span className="text-sm text-gray-500">{hint}</span>}
            {error && <span className="text-sm text-red-600">{error}</span>}
        </label>
    );
}

const control =
    'w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-xs outline-none placeholder:text-gray-400 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 aria-invalid:border-red-500';

export function Input(props: ComponentProps<'input'>) {
    return <input {...props} className={control} />;
}

export function Select(props: ComponentProps<'select'>) {
    return <select {...props} className={control} />;
}

export function Button({
    variant = 'primary',
    ...props
}: ComponentProps<'button'> & { variant?: 'primary' | 'secondary' | 'danger' }) {
    const styles = {
        primary: 'bg-sky-700 text-white hover:bg-sky-800',
        secondary: 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50',
        danger: 'border border-gray-300 bg-white text-red-700 hover:bg-red-50',
    }[variant];

    return (
        <button
            {...props}
            className={`inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:opacity-60 ${styles}`}
        />
    );
}

export function Wordmark() {
    return (
        <span className="text-lg font-semibold tracking-tight text-gray-900">
            Alcedo <span className="font-normal text-gray-500">by evoize</span>
        </span>
    );
}
