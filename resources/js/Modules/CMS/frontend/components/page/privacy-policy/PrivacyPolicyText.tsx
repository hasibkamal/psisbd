import { Link } from '@inertiajs/react';
import type { ComponentProps, ReactNode } from 'react';

const linkClass =
    'font-medium text-primary-600 underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary-700 hover:decoration-primary';

/** Short sub-heading that groups a block inside a policy section. */
export function PolicySubheading({ children }: { children: ReactNode }) {
    return (
        <h3 className="pt-2 text-sm font-semibold text-gray-900 sm:text-[15px]">
            {children}
        </h3>
    );
}

/** Bold lead-in for a list item, e.g. "Account details". */
export function PolicyTerm({ children }: { children: ReactNode }) {
    return <strong className="font-semibold text-gray-900">{children}</strong>;
}

/** Square-bulleted list. */
export function PolicyList({ children }: { children: ReactNode }) {
    return <ul className="space-y-2.5">{children}</ul>;
}

export function PolicyListItem({ children }: { children: ReactNode }) {
    return (
        <li className="flex gap-3">
            <span
                aria-hidden="true"
                className="mt-2.75 size-1.5 shrink-0 bg-primary"
            />
            <span className="min-w-0">{children}</span>
        </li>
    );
}

/** Highlighted statement with an accent rule. */
export function PolicyNote({ children }: { children: ReactNode }) {
    return (
        <p className="border-l-2 border-primary bg-primary/5 px-4 py-3 text-sm font-medium text-gray-800">
            {children}
        </p>
    );
}

/** In-app link inside policy copy. */
export function PolicyLink({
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

/** A mailto link when a contact address is configured, plain text otherwise. */
export function PolicyEmailLink({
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
