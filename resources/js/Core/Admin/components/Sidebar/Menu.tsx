import { useLayoutEffect, useMemo, useState } from 'react';
import { Accordion } from '@/Core/Admin/components/Sidebar/Accordion';
import { useDidUpdate } from '@/Core/Admin/composables/useDidUpdate';
import type { NavigationTree } from '@/Core/Admin/navigation';
import { useCurrentUrl } from '@/Core/Shared/composables/useCurrentUrl';
import { CollapsibleItem } from './CollapsibleItem';
import { MenuItem } from './MenuItem';

function Divider() {
    return <div className="my-2.5 h-px bg-gray-200" />;
}

function isRouteActive(path: string | undefined, currentUrl: string): boolean {
    if (!path) {
        return false;
    }

    return currentUrl === path || currentUrl.startsWith(path + '/');
}

/**
 * Picks the single most specific match among sibling items for a flat ('item') menu list,
 * so a shorter path (e.g. the index route) doesn't also light up alongside a nested sibling
 * (e.g. its own "create" route) that happens to share it as a prefix.
 */
function findBestActivePath(
    nav: NavigationTree[],
    currentUrl: string,
): string | undefined {
    let best: string | undefined;

    for (const item of nav) {
        if (!isRouteActive(item.path, currentUrl)) {
            continue;
        }

        if (!best || (item.path as string).length > best.length) {
            best = item.path;
        }
    }

    return best;
}

export function Menu({ nav }: { nav: NavigationTree[] }) {
    const { currentUrl } = useCurrentUrl();

    const initialActivePath = useMemo(
        () =>
            nav.find((item) => isRouteActive(item.path, currentUrl))?.path ??
            '',
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [],
    );

    const [expanded, setExpanded] = useState(initialActivePath);

    const bestActivePath = useMemo(
        () => findBestActivePath(nav, currentUrl),
        [nav, currentUrl],
    );

    useDidUpdate(() => {
        const activePath = nav.find((item) =>
            isRouteActive(item.path, currentUrl),
        )?.path;

        if (activePath && expanded !== activePath) {
            setExpanded(activePath);
        }
    }, [currentUrl]);

    useLayoutEffect(() => {
        document
            .querySelector('[data-menu-active=true]')
            ?.scrollIntoView({ block: 'center' });
    }, []);

    return (
        <Accordion
            value={expanded}
            onChange={setExpanded}
            className="flex flex-col overflow-hidden"
        >
            <div className="hide-scrollbar h-full overflow-x-hidden overflow-y-auto pb-6">
                <div className="flex h-full flex-1 flex-col px-4">
                    {nav.map((item) => {
                        switch (item.type) {
                            case 'collapse':
                                return (
                                    <CollapsibleItem
                                        key={item.path}
                                        data={item}
                                    />
                                );
                            case 'item':
                                return (
                                    <MenuItem
                                        key={item.path}
                                        data={item}
                                        isActive={item.path === bestActivePath}
                                    />
                                );
                            case 'divider':
                                return <Divider key={item.id} />;
                            default:
                                return null;
                        }
                    })}
                </div>
            </div>
        </Accordion>
    );
}
