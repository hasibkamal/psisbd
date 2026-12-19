import { usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import { useDidUpdate } from '@/Core/Admin/composables/useDidUpdate';
import { useMediaQuery } from '@/Core/Admin/composables/useMediaQuery';
import {
    filterNavigationByPermissions,
    filterNavigationByUserType,
    navigation,
    resolveDashboardPath,
    settingsNav,
} from '@/Core/Admin/navigation';
import { useCurrentUrl } from '@/Core/Shared/composables/useCurrentUrl';
import { useSidebarStore } from '@/Stores/sidebar.store';
import { LeftPanel } from './LeftPanel';
import { RightPanel } from './RightPanel';

export type SegmentPath = string | undefined;

function isRouteActive(path: string | undefined, currentUrl: string): boolean {
    if (!path) {
        return false;
    }

    return currentUrl === path || currentUrl.startsWith(path + '/');
}

export function Sidebar() {
    const { currentUrl: pathname } = useCurrentUrl();
    const { auth } = usePage().props;

    const visibleNavigation = useMemo(
        () =>
            resolveDashboardPath(
                filterNavigationByUserType(
                    filterNavigationByPermissions(navigation, auth.permissions),
                    auth.user.type,
                ),
                auth.user.type,
            ),
        [auth.permissions, auth.user.type],
    );
    const visibleSettingsNav = useMemo(
        () =>
            filterNavigationByUserType(
                filterNavigationByPermissions([settingsNav], auth.permissions),
                auth.user.type,
            )[0],
        [auth.permissions, auth.user.type],
    );

    const segments = useMemo(
        () =>
            visibleSettingsNav
                ? [...visibleNavigation, visibleSettingsNav]
                : visibleNavigation,
        [visibleNavigation, visibleSettingsNav],
    );

    const open = useSidebarStore((s) => s.open);
    const close = useSidebarStore((s) => s.close);
    const isLgAndDown = !useMediaQuery('(min-width: 1280px)');

    const initialSegment = useMemo(
        () =>
            segments.find(
                (item) =>
                    isRouteActive(item.path, pathname) ||
                    item.childs?.some((child) =>
                        isRouteActive(child.path, pathname),
                    ),
            ),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [],
    );

    const [activeSegmentPath, setActiveSegmentPath] = useState<SegmentPath>(
        initialSegment?.path,
    );

    const currentSegment = useMemo(() => {
        return segments.find((item) => item.path === activeSegmentPath);
    }, [segments, activeSegmentPath]);

    useDidUpdate(() => {
        const activePath = segments.find(
            (item) =>
                isRouteActive(item.path, pathname) ||
                item.childs?.some((child) =>
                    isRouteActive(child.path, pathname),
                ),
        )?.path;

        setActiveSegmentPath(activePath);
    }, [pathname]);

    // Syncs the real viewport state after mount (and on resize), once hydration has
    // already committed with the deterministic collapsed default from the store.
    useEffect(() => {
        if (isLgAndDown) {
            close();
        } else {
            open();
        }
    }, [isLgAndDown, open, close]);

    return (
        <>
            <LeftPanel
                nav={visibleNavigation}
                activeSegmentPath={activeSegmentPath}
                setActiveSegmentPath={setActiveSegmentPath}
                settingsNav={visibleSettingsNav}
            />
            <RightPanel close={close} currentSegment={currentSegment} />
        </>
    );
}
