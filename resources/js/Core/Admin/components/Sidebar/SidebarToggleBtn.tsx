import { clsx } from 'clsx';
import { useTransition } from 'react';
import { useSidebarStore } from '@/Stores/sidebar.store';

export function SidebarToggleBtn() {
    const toggle = useSidebarStore((s) => s.toggle);
    const isExpanded = useSidebarStore((s) => s.isExpanded);
    const [, startTransition] = useTransition();

    return (
        <button
            onClick={() => startTransition(toggle)}
            className={clsx(
                isExpanded && 'active',
                'sidebar-toggle-btn flex size-7 cursor-pointer flex-col justify-center space-y-1.5 text-primary-600 outline-hidden focus:outline-hidden ltr:ml-0.5 rtl:mr-0.5',
            )}
        >
            <span />
            <span />
            <span />
        </button>
    );
}
