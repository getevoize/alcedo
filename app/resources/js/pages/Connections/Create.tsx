import { Form, Link } from '@inertiajs/react';

import { Button, Field, Input, Select } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';

interface ProviderOption {
    id: string;
    name: string;
}

export default function Create({ providers }: { providers: ProviderOption[] }) {
    return (
        <AppLayout title="Add connection">
            <div className="max-w-lg rounded-xl border border-gray-200 bg-white p-6">
                {providers.length === 0 ? (
                    <p className="text-sm text-gray-600">
                        No providers are available yet. Each vendor needs a provider definition first; once one is
                        added, it shows up here.
                    </p>
                ) : (
                    <Form action="/connections" method="post" className="flex flex-col gap-5">
                        {({ errors, processing }) => (
                            <>
                                <Field label="Vendor" error={errors.provider}>
                                    <Select name="provider" required defaultValue="" aria-invalid={!!errors.provider}>
                                        <option value="" disabled>
                                            Choose a vendor
                                        </option>
                                        {providers.map((provider) => (
                                            <option key={provider.id} value={provider.id}>
                                                {provider.name}
                                            </option>
                                        ))}
                                    </Select>
                                </Field>

                                <Field
                                    label="Name (optional)"
                                    error={errors.name}
                                    hint="Tell accounts at the same vendor apart, like “Personal” and “Business”."
                                >
                                    <Input name="name" maxLength={100} aria-invalid={!!errors.name} />
                                </Field>

                                <p className="text-sm text-gray-500">
                                    You'll sign in on the vendor's own page the first time you fetch.
                                </p>

                                <div className="flex items-center gap-3">
                                    <Button type="submit" disabled={processing}>
                                        Add connection
                                    </Button>
                                    <Link
                                        href="/connections"
                                        className="text-sm font-medium text-gray-600 hover:text-gray-900"
                                    >
                                        Cancel
                                    </Link>
                                </div>
                            </>
                        )}
                    </Form>
                )}
            </div>
        </AppLayout>
    );
}
