import { clsx } from 'clsx';
import { SidebarToggleBtn } from '@/Core/Admin/components/Sidebar/SidebarToggleBtn';

// ── Header ────────────────────────────────────────────────────────────────

export function Header() {
    return (
        <header
            className={clsx(
                'app-header transition-content sticky top-0 z-20 flex h-[65px] shrink-0 items-center justify-between border-b border-gray-200 bg-white/80 px-(--margin-x) backdrop-blur-sm backdrop-saturate-150',
            )}
        >
            <SidebarToggleBtn />
        </header>
    );
}
