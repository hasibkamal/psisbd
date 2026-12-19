import { Link } from '@inertiajs/react';
import type { Dispatch, ElementType, SetStateAction } from 'react';
import { Item } from '@/Core/Admin/components/Sidebar/Item';
import { Profile } from '@/Core/Admin/components/Sidebar/Profile';
import { ScrollShadow } from '@/Core/Admin/components/Sidebar/ScrollShadow';
import type { NavigationTree } from '@/Core/Admin/navigation';
import { index as cmsIndex } from '@/routes/cms';
import { useSidebarStore } from '@/Stores/sidebar.store';
import type { SegmentPath } from '.';

export interface LeftPanelProps {
    nav: NavigationTree[];
    setActiveSegmentPath?: Dispatch<SetStateAction<SegmentPath>>;
    activeSegmentPath: SegmentPath;
    settingsNav?: NavigationTree;
}

export function LeftPanel({
    nav,
    setActiveSegmentPath,
    activeSegmentPath,
    settingsNav,
}: LeftPanelProps) {
    const isExpanded = useSidebarStore((s) => s.isExpanded);
    const open = useSidebarStore((s) => s.open);

    const handleSegmentSelect = (path: string) => {
        setActiveSegmentPath?.(path);

        if (!isExpanded) {
            open();
        }
    };

    const getItemProps = ({ path, type, title, childs }: NavigationTree) => {
        const hasIndexChild =
            childs?.some((child) => child.path === path) ?? false;
        const isLink = type === 'item' || hasIndexChild;
        const hasGroup = type === 'root' && !!childs;

        return {
            component: isLink ? Link : ('button' as ElementType),
            ...(isLink ? { href: path } : {}),
            onClick: hasGroup
                ? () => handleSegmentSelect(path as string)
                : undefined,
            isActive: path === activeSegmentPath,
            title: title as string,
        };
    };

    return (
        <div className="main-panel">
            <div className="flex h-full w-full flex-col items-center border-gray-150 bg-white ltr:border-r rtl:border-l">
                <div className="flex pt-3.5">
                    <Link href={cmsIndex()}>
                        <img src="/apple-touch-icon.png" alt="Logo" className="size-10 object-contain" />
                    </Link>
                </div>
                <ScrollShadow
                    data-root-menu
                    className="hide-scrollbar flex w-full grow flex-col items-center space-y-4 overflow-y-auto pt-5 lg:space-y-3 xl:pt-5 2xl:space-y-4"
                >
                    {nav.map((item) => (
                        <Item
                            key={item.path ?? item.id}
                            {...getItemProps(item)}
                            id={item.id}
                            icon={item.icon}
                        />
                    ))}
                </ScrollShadow>
                <div className="flex flex-col items-center space-y-3 py-2.5">
                    {settingsNav && (
                        <Item
                            {...getItemProps(settingsNav)}
                            id={settingsNav.id}
                            icon={settingsNav.icon}
                        />
                    )}
                    <Profile />
                </div>
            </div>
        </div>
    );
}
