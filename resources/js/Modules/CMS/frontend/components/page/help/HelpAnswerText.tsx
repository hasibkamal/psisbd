import { Link } from '@inertiajs/react';
import type { ComponentProps, ReactNode } from 'react';

const linkClass =
    'font-medium text-primary-600 underline-offset-2 transition-colors hover:text-primary-700 hover:underline';

/** Highlights a button, menu item, or status name the reader will see on the site. */
export function HelpTerm({ children }: { children: ReactNode }) {
    return <span className="font-medium text-gray-900">{children}</span>;
}

/** In-app link inside an answer. */
export function HelpLink({
    href,
    children,
}: {
    href: ComponentProps<typeof Link>['href'];
    children: ReactNode;
}) {
    return (
        <Link href={href} className={linkClass}>
            {children}
        </Link>
    );
}

/** A mailto link when a support address is configured, plain text otherwise. */
export function HelpEmailLink({
    email,
    children,
}: {
    email: string | null;
    children: ReactNode;
}) {
    if (!email) {
        return <>{children}</>;
    }

    return (
        <a href={`mailto:${email}`} className={linkClass}>
            {children}
        </a>
    );
}
