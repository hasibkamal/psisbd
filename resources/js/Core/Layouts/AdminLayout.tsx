import { Header } from '@/Core/Admin/components/Header';
import { Sidebar } from '@/Core/Admin/components/Sidebar';
import { Tooltip } from '@/Core/Admin/components/Tooltip';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Header />
            <main className="main-content transition-content grid grid-cols-1">
                {children}
            </main>
            <Sidebar />
            <Tooltip />
        </>
    );
}
