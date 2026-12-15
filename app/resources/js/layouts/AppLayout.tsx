import { Head, Link, usePage } from '@inertiajs/react';
import { ChevronsUpDown, LogOut, Plug } from 'lucide-react';
import type { ReactNode } from 'react';

import { FlashToaster } from '@/components/flash-toaster';
import { Logo, LogoMark } from '@/components/logo';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { TooltipProvider } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types';

const navigation = [{ label: 'Connections', href: '/connections', icon: Plug }];

export default function AppLayout({
    title,
    actions,
    children,
}: {
    title: string;
    actions?: ReactNode;
    children: ReactNode;
}) {
    return (
        <TooltipProvider delayDuration={300}>
            <Head title={title} />

            <div className="flex min-h-svh bg-sidebar">
                <aside className="sticky top-0 hidden h-svh w-60 shrink-0 flex-col gap-4 px-3 py-3 md:flex">
                    <Link href="/connections" className="px-2 py-1.5">
                        <Logo />
                    </Link>
                    <Navigation />
                    <div className="mt-auto">
                        <UserMenu />
                    </div>
                </aside>

                <div className="flex min-w-0 flex-1 flex-col md:py-2 md:pr-2">
                    <div className="flex min-h-svh flex-1 flex-col bg-background md:min-h-0 md:rounded-xl md:border md:shadow-xs">
                        <header className="flex h-12 shrink-0 items-center justify-between gap-4 border-b px-4 md:px-6">
                            <div className="flex items-center gap-3">
                                <Link href="/connections" className="md:hidden" aria-label="Alcedo">
                                    <LogoMark />
                                </Link>
                                <span className="hidden h-4 w-px bg-border max-md:block" />
                                <h1 className="text-sm font-medium">{title}</h1>
                            </div>
                            <div className="flex items-center gap-2">
                                {actions}
                                <div className="md:hidden">
                                    <UserMenu compact />
                                </div>
                            </div>
                        </header>

                        <main className="flex-1 px-4 py-6 md:px-6 md:py-8">
                            <div className="mx-auto w-full max-w-4xl">{children}</div>
                        </main>
                    </div>
                </div>
            </div>

            <FlashToaster />
        </TooltipProvider>
    );
}

function Navigation() {
    const { url } = usePage();

    return (
        <nav className="flex flex-col gap-0.5">
            {navigation.map(({ label, href, icon: Icon }) => {
                const active = url.startsWith(href);
                return (
                    <Link
                        key={href}
                        href={href}
                        className={cn(
                            'flex h-8 items-center gap-2.5 rounded-md px-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
                            active && 'bg-accent font-medium text-foreground',
                        )}
                    >
                        <Icon className="size-4" />
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}

function UserMenu({ compact = false }: { compact?: boolean }) {
    const { user } = usePage<SharedProps>().props;
    if (!user) return null;

    const initials = user.name
        .split(/\s+/)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className={cn(
                    'flex items-center gap-2.5 rounded-md text-left text-sm outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50',
                    compact ? 'p-1' : 'w-full px-2 py-1.5',
                )}
            >
                <Avatar className="size-6">
                    <AvatarFallback className="bg-brand/15 text-[10px] font-semibold text-brand">
                        {initials}
                    </AvatarFallback>
                </Avatar>
                {!compact && (
                    <>
                        <span className="min-w-0 flex-1 truncate font-medium">{user.name}</span>
                        <ChevronsUpDown className="size-3.5 text-muted-foreground" />
                    </>
                )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align={compact ? 'end' : 'start'} side={compact ? 'bottom' : 'top'} className="w-56">
                <DropdownMenuLabel className="font-normal">
                    <p className="truncate text-sm font-medium">{user.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href="/logout" method="post" as="button" className="w-full">
                        <LogOut />
                        Sign out
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
