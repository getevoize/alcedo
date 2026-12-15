import { Form, Link } from '@inertiajs/react';
import { Loader2 } from 'lucide-react';

import { Field } from '@/components/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AuthLayout from '@/layouts/AuthLayout';

export default function Register() {
    return (
        <AuthLayout
            title="Create your account"
            description="Alcedo never stores your vendor passwords."
            footer={
                <>
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-foreground hover:underline">
                        Sign in
                    </Link>
                </>
            }
        >
            <Form
                action="/register"
                method="post"
                resetOnError={['password', 'password_confirmation']}
                className="grid gap-4"
            >
                {({ errors, processing }) => (
                    <>
                        <Field label="Name" htmlFor="name" error={errors.name}>
                            <Input
                                id="name"
                                name="name"
                                autoComplete="name"
                                required
                                autoFocus
                                aria-invalid={!!errors.name}
                            />
                        </Field>

                        <Field label="Email" htmlFor="email" error={errors.email}>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                placeholder="you@company.com"
                                required
                                aria-invalid={!!errors.email}
                            />
                        </Field>

                        <Field
                            label="Password"
                            htmlFor="password"
                            error={errors.password}
                            hint="At least 12 characters."
                        >
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                autoComplete="new-password"
                                required
                                aria-invalid={!!errors.password}
                            />
                        </Field>

                        <Field
                            label="Confirm password"
                            htmlFor="password_confirmation"
                            error={errors.password_confirmation}
                        >
                            <Input
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                autoComplete="new-password"
                                required
                            />
                        </Field>

                        <Button type="submit" disabled={processing} className="mt-1 w-full">
                            {processing && <Loader2 className="animate-spin" />}
                            Create account
                        </Button>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
