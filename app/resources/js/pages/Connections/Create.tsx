import { Form, Link } from '@inertiajs/react';
import { Check, Loader2, ShieldCheck } from 'lucide-react';

import { Field } from '@/components/field';
import { ProviderIcon } from '@/components/provider-icon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/AppLayout';

interface ProviderOption {
    id: string;
    name: string;
}

export default function Create({ providers }: { providers: ProviderOption[] }) {
    return (
        <AppLayout title="Add connection">
            <div className="mx-auto max-w-xl">
                <div className="mb-8 grid gap-1.5">
                    <h2 className="text-lg font-semibold tracking-tight">Connect a vendor</h2>
                    <p className="text-sm text-muted-foreground">
                        Pick the vendor you get invoices from. You'll sign in on their own page the first time you
                        fetch.
                    </p>
                </div>

                {providers.length === 0 ? (
                    <p className="rounded-xl border border-dashed px-6 py-10 text-center text-sm text-muted-foreground">
                        No vendors are available yet. Each one needs a provider definition first.
                    </p>
                ) : (
                    <Form action="/connections" method="post" className="grid gap-8">
                        {({ errors, processing }) => (
                            <>
                                <fieldset className="grid gap-3">
                                    <legend className="mb-3 text-sm font-medium">Vendor</legend>
                                    <div className="grid gap-2 sm:grid-cols-2">
                                        {providers.map((provider, index) => (
                                            <label
                                                key={provider.id}
                                                className="group relative flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-3 shadow-xs transition-all hover:border-foreground/20 has-checked:border-brand has-checked:ring-3 has-checked:ring-brand/15"
                                            >
                                                <input
                                                    type="radio"
                                                    name="provider"
                                                    value={provider.id}
                                                    required
                                                    defaultChecked={providers.length === 1 && index === 0}
                                                    className="peer sr-only"
                                                />
                                                <ProviderIcon id={provider.id} name={provider.name} />
                                                <span className="flex-1 text-sm font-medium">{provider.name}</span>
                                                <span className="inline-flex size-4 items-center justify-center rounded-full border transition-colors peer-checked:border-brand peer-checked:bg-brand peer-checked:text-brand-foreground [&_svg]:opacity-0 peer-checked:[&_svg]:opacity-100">
                                                    <Check className="size-2.5" strokeWidth={3} />
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                    {errors.provider && <p className="text-xs text-destructive">{errors.provider}</p>}
                                </fieldset>

                                <Field
                                    label="Name"
                                    htmlFor="name"
                                    error={errors.name}
                                    hint="Optional. Tells accounts at the same vendor apart, like “Personal” and “Business”."
                                >
                                    <Input id="name" name="name" maxLength={100} aria-invalid={!!errors.name} />
                                </Field>

                                <div className="flex items-start gap-3 rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
                                    <ShieldCheck className="mt-px size-4 shrink-0 text-brand" />
                                    <p>
                                        Alcedo never sees or stores your vendor password. Only the signed-in session is
                                        kept, encrypted.
                                    </p>
                                </div>

                                <div className="flex items-center justify-end gap-2 border-t pt-6">
                                    <Button variant="ghost" asChild>
                                        <Link href="/connections">Cancel</Link>
                                    </Button>
                                    <Button type="submit" disabled={processing}>
                                        {processing && <Loader2 className="animate-spin" />}
                                        Add connection
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                )}
            </div>
        </AppLayout>
    );
}
