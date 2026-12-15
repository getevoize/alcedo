import { Form, Link } from '@inertiajs/react';
import { Loader2 } from 'lucide-react';

import { Field } from '@/components/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AuthLayout from '@/layouts/AuthLayout';

export default function Login() {
    return (
        <AuthLayout
            title="Welcome back"
            description="Sign in to fetch your invoices."
            footer={
                <>
                    No account yet?{' '}
                    <Link href="/register" className="font-medium text-foreground hover:underline">
                        Create one
                    </Link>
                </>
            }
        >
            <Form action="/login" method="post" resetOnError={['password']} className="grid gap-4">
                {({ errors, processing }) => (
                    <>
                        <Field label="Email" htmlFor="email" error={errors.email}>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                placeholder="you@company.com"
                                required
                                autoFocus
                                aria-invalid={!!errors.email}
                            />
                        </Field>

                        <Field label="Password" htmlFor="password" error={errors.password}>
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                autoComplete="current-password"
                                required
                                aria-invalid={!!errors.password}
                            />
                        </Field>

                        <label className="flex items-center gap-2 text-sm text-muted-foreground">
                            <input type="checkbox" name="remember" value="true" className="size-3.5 accent-brand" />
                            Keep me signed in
                        </label>

                        <Button type="submit" disabled={processing} className="mt-1 w-full">
                            {processing && <Loader2 className="animate-spin" />}
                            Sign in
                        </Button>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
