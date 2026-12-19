import { Link } from '@inertiajs/react';
import { clsx } from 'clsx';
import type { NavigationTree } from '@/Core/Admin/navigation';
import { useSidebarStore } from '@/Stores/sidebar.store';

function isMobile() {
    return !window.matchMedia('(min-width: 1280px)').matches;
}

export function MenuItem({
    data,
    isActive: active,
}: {
    data: NavigationTree;
    isActive: boolean;
}) {
    const close = useSidebarStore((s) => s.close);

    return (
        <Link
            href={data.path as string}
            onClick={() => isMobile() && close()}
            className={clsx(
                'outline-hidden transition-colors duration-300 ease-in-out',
                active
                    ? 'font-medium text-primary-600'
                    : 'text-gray-600 hover:text-gray-900',
            )}
        >
            <div
                data-menu-active={active}
                style={{ height: '34px' }}
                className="flex items-center justify-between text-xs-plus tracking-wide"
            >
                <span className="mr-1 truncate">{data.title}</span>
            </div>
        </Link>
    );
}
