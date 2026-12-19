import { Link } from '@inertiajs/react';
import { clsx } from 'clsx';
import type { NavigationTree } from '@/Core/Admin/navigation';
import { useCurrentUrl } from '@/Core/Shared/composables/useCurrentUrl';
import { useSidebarStore } from '@/Stores/sidebar.store';

function isMobile() {
    return !window.matchMedia('(min-width: 1280px)').matches;
}

function isActive(path: string, currentUrl: string): boolean {
    return currentUrl === path || currentUrl.startsWith(path + '/');
}

export function CollapsibleMenuItem({ data }: { data: NavigationTree }) {
    const close = useSidebarStore((s) => s.close);
    const { currentUrl } = useCurrentUrl();
    const active = isActive(data.path ?? '', currentUrl);

    return (
        <Link
            href={data.path as string}
            onClick={() => isMobile() && close()}
            id={data.id}
            className={clsx(
                'flex items-center justify-between px-2 text-xs-plus tracking-wide outline-hidden transition-[color,padding-left,padding-right] duration-300 ease-in-out hover:ltr:pl-4 hover:rtl:pr-4',
                active
                    ? 'font-medium text-primary-600'
                    : 'text-gray-600 hover:text-gray-900 focus:text-gray-900',
            )}
        >
            <div
                data-menu-active={active}
                className="flex min-w-0 items-center justify-between"
                style={{ height: '34px' }}
            >
                <div className="flex min-w-0 items-center space-x-2 rtl:space-x-reverse">
                    <div
                        className={clsx(
                            'size-1.5 rounded-full border border-current',
                            active
                                ? 'bg-primary-600 opacity-80'
                                : 'opacity-50 transition-all',
                        )}
                    />
                    <span className="truncate">{data.title}</span>
                </div>
            </div>
        </Link>
    );
}
