import clsx from 'clsx';
import type { ReactNode } from 'react';

interface CardProps {
    title?: ReactNode;
    icon?: ReactNode;
    description?: ReactNode;
    className?: string;
    children: ReactNode;
}

export function Card({ title, icon, description, className, children }: CardProps) {
    return (
        <div className={clsx('rounded-xl border border-gray-200 bg-white shadow-sm', className)}>
            {title && (
                <div className="flex items-start gap-3 border-b border-gray-100 px-5 py-4">
                    {icon && <span className="mt-0.5 shrink-0 text-primary-600">{icon}</span>}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
                        {description && <p className="mt-0.5 text-xs text-gray-500">{description}</p>}
                    </div>
                </div>
            )}
            <div className="space-y-5 p-5">{children}</div>
        </div>
    );
}