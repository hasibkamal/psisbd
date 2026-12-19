import { clsx } from 'clsx';
import type { ElementType, ComponentPropsWithoutRef } from 'react';
import { navigationIcons } from '@/Core/Admin/navigation/icons';

export interface ItemProps {
    id: string;
    title: string;
    href?: string;
    isActive?: boolean;
    icon?: string;
    component?: ElementType;
    onClick?: () => void;
    onKeyDown?: ComponentPropsWithoutRef<'button'>['onKeyDown'];
}

export function Item({
    id: _id,
    title,
    isActive,
    icon,
    component,
    onKeyDown,
    ...rest
}: ItemProps) {
    if (!icon || !navigationIcons[icon]) {
        throw new Error(`Icon "${icon}" not found in navigationIcons`);
    }

    const Element = component || 'button';
    const Icon = navigationIcons[icon];

    return (
        <Element
            data-root-menu-item
            data-tooltip
            data-tooltip-content={title}
            data-tooltip-place="right"
            className={clsx(
                'relative flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg outline-hidden transition-colors duration-200',
                isActive
                    ? 'bg-primary-600/10 text-primary-600'
                    : 'text-gray-500 hover:bg-primary-600/20 focus:bg-primary-600/20 active:bg-primary-600/25',
            )}
            onKeyDown={onKeyDown}
            {...rest}
        >
            <Icon className="size-5" />
        </Element>
    );
}
