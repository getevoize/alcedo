import { Form, Link } from '@inertiajs/react';

import { Button, Field, Input } from '../../components/ui';
import AuthLayout from '../../layouts/AuthLayout';

export default function Login() {
    return (
        <AuthLayout title="Sign in" description="Fetch your invoices from every vendor in one place.">
            <Form action="/login" method="post" resetOnError={['password']} className="flex flex-col gap-4">
                {({ errors, processing }) => (
                    <>
                        <Field label="Email" error={errors.email}>
                            <Input
                                type="email"
                                name="email"
                                autoComplete="email"
                                required
                                autoFocus
                                aria-invalid={!!errors.email}
                            />
                        </Field>

                        <Field label="Password" error={errors.password}>
                            <Input
                                type="password"
                                name="password"
                                autoComplete="current-password"
                                required
                                aria-invalid={!!errors.password}
                            />
                        </Field>

                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <input
                                type="checkbox"
                                name="remember"
                                value="true"
                                className="size-4 rounded border-gray-300 accent-sky-700"
                            />
                            Keep me signed in
                        </label>

                        <Button type="submit" disabled={processing}>
                            Sign in
                        </Button>
                    </>
                )}
            </Form>

            <p className="mt-6 text-center text-sm text-gray-500">
                No account yet?{' '}
                <Link href="/register" className="font-medium text-sky-700 hover:text-sky-800">
                    Create one
                </Link>
            </p>
        </AuthLayout>
    );
}
