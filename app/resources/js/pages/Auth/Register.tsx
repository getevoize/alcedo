import { Form, Link } from '@inertiajs/react';

import { Button, Field, Input } from '../../components/ui';
import AuthLayout from '../../layouts/AuthLayout';

export default function Register() {
    return (
        <AuthLayout title="Create your account" description="Alcedo never stores your vendor passwords.">
            <Form
                action="/register"
                method="post"
                resetOnError={['password', 'password_confirmation']}
                className="flex flex-col gap-4"
            >
                {({ errors, processing }) => (
                    <>
                        <Field label="Name" error={errors.name}>
                            <Input name="name" autoComplete="name" required autoFocus aria-invalid={!!errors.name} />
                        </Field>

                        <Field label="Email" error={errors.email}>
                            <Input
                                type="email"
                                name="email"
                                autoComplete="email"
                                required
                                aria-invalid={!!errors.email}
                            />
                        </Field>

                        <Field label="Password" error={errors.password} hint="At least 12 characters.">
                            <Input
                                type="password"
                                name="password"
                                autoComplete="new-password"
                                required
                                aria-invalid={!!errors.password}
                            />
                        </Field>

                        <Field label="Confirm password" error={errors.password_confirmation}>
                            <Input type="password" name="password_confirmation" autoComplete="new-password" required />
                        </Field>

                        <Button type="submit" disabled={processing}>
                            Create account
                        </Button>
                    </>
                )}
            </Form>

            <p className="mt-6 text-center text-sm text-gray-500">
                Already have an account?{' '}
                <Link href="/login" className="font-medium text-sky-700 hover:text-sky-800">
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    );
}
