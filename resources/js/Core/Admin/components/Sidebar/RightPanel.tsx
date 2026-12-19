import { ChevronLeft } from 'lucide-react';
import { Menu } from '@/Core/Admin/components/Sidebar/Menu';
import type { NavigationTree } from '@/Core/Admin/navigation';

export interface RightPanelProps {
    currentSegment?: NavigationTree;
    close: () => void;
}

export function RightPanel({ currentSegment, close }: RightPanelProps) {
    return (
        <div className="prime-panel flex h-full flex-col border-r border-gray-150">
            <div className="flex h-full grow flex-col bg-white ltr:pl-(--main-panel-width) rtl:pr-(--main-panel-width)">
                <div className="relative flex h-16 w-full shrink-0 items-center justify-between pr-1 pl-4 rtl:pr-4 rtl:pl-1">
                    <p className="truncate text-base tracking-wider text-gray-800">
                        {currentSegment?.title}
                    </p>
                    <button
                        onClick={close}
                        className="flex size-7 cursor-pointer items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-100 xl:hidden"
                    >
                        <ChevronLeft className="size-6 rtl:rotate-180" />
                    </button>
                </div>
                {currentSegment?.childs && <Menu nav={currentSegment.childs} />}
            </div>
        </div>
    );
}
