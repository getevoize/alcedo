import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';

import { Toaster } from '@/components/ui/sonner';

export function FlashToaster() {
    const { flash } = usePage();
    const message = flash?.toast;

    useEffect(() => {
        if (typeof message === 'string') toast.success(message);
    }, [flash, message]);

    return <Toaster position="top-center" />;
}
