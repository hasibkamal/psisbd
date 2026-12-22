import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

import { isNavItemActive, mainNavItems } from '@/Core/Frontend/navigation';
import { cn } from '@/Core/Frontend/utils/cn';

interface Highlight {
    left: number;
    width: number;
}

/**
 * Desktop main menu (lg and up), rendered inside the header bar. A soft pill
 * glides to whichever item is hovered or focused; the current page keeps a
 * teal marker. Smaller screens get the same items in `PagesDrawer`.
 */
const HeaderBottom = () => {
    const { url } = usePage();
    const [highlight, setHighlight] = useState<Highlight | null>(null);

    const moveHighlight = (element: HTMLElement) =>
        setHighlight({ left: element.offsetLeft, width: element.offsetWidth });

    return (
        <nav
            aria-label="Main"
            onMouseLeave={() => setHighlight(null)}
            className="relative hidden items-center lg:flex"
        >
            {/* Hover pill */}
            <span
                aria-hidden="true"
                style={{
                    transform: `translateX(${highlight?.left ?? 0}px)`,
                    width: highlight?.width ?? 0,
                }}
                className={cn(
                    'absolute top-1/2 left-0 h-10 -translate-y-1/2 rounded-full bg-primary/[0.07] transition-all duration-300 ease-out motion-reduce:transition-none',
                    highlight ? 'opacity-100' : 'opacity-0',
                )}
            />

            {mainNavItems.map((item) => {
                const active = isNavItemActive(item.href, url);

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        onMouseEnter={(event) =>
                            moveHighlight(event.currentTarget)
                        }
                        onFocus={(event) => moveHighlight(event.currentTarget)}
                        onBlur={() => setHighlight(null)}
                        className={cn(
                            'relative z-10 flex h-10 items-center rounded-full px-3.5 text-[15px] font-medium whitespace-nowrap transition-colors duration-200 xl:px-4',
                            active
                                ? 'text-primary'
                                : 'text-gray-600 hover:text-primary-800',
                        )}
                    >
                        {item.name}
                        {/* Current-page marker */}
                        <span
                            aria-hidden="true"
                            className={cn(
                                'absolute bottom-0.5 left-1/2 h-1 -translate-x-1/2 rounded-full bg-electric-500 transition-all duration-300',
                                active ? 'w-4 opacity-100' : 'w-0 opacity-0',
                            )}
                        />
                    </Link>
                );
            })}
        </nav>
    );
};

export default HeaderBottom;
