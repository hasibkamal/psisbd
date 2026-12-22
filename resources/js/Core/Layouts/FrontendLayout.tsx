import { Footer } from '@/Core/Frontend/components/Footer';
import { HeaderTop } from '@/Core/Frontend/components/Header/HeaderTop';
import { ToastContainer } from '@/Core/Frontend/utils/toast';

export default function FrontendLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div
            className="frontend-root bg-background text-foreground antialiased"
            data-theme-primary="navy"
        >
            <ToastContainer />

            <HeaderTop />

            <main className="z-10 bg-background">{children}</main>

            <div className="w-full">
                <div className="w-full border-t border-border">
                    <Footer />
                </div>
            </div>
        </div>
    );
}
