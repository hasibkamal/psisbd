import { clsx } from 'clsx';
import { forwardRef } from 'react';
import type { CSSProperties, ComponentPropsWithoutRef } from 'react';
import { useDataScrollOverflow } from '@/Core/Admin/composables/useDataScrollOverflow';

interface ScrollShadowProps extends Omit<
    ComponentPropsWithoutRef<'div'>,
    'style'
> {
    size?: number;
    offset?: number;
    isEnabled?: boolean;
    orientation?: 'vertical' | 'horizontal' | 'both';
    style?: CSSProperties;
}

export const ScrollShadow = forwardRef<HTMLDivElement, ScrollShadowProps>(
    function ScrollShadow(
        {
            children,
            className,
            size = 10,
            offset = 0,
            isEnabled = true,
            orientation = 'vertical',
            style,
            ...rest
        },
        _ref,
    ) {
        const { ref: domRef } = useDataScrollOverflow({
            offset,
            isEnabled,
            overflowCheck: orientation,
        });

        return (
            <div
                ref={domRef as React.RefObject<HTMLDivElement>}
                data-orientation={orientation}
                className={clsx(
                    orientation === 'vertical' && 'overflow-y-auto',
                    orientation === 'horizontal' && 'overflow-x-auto',
                    orientation === 'both' && 'overflow-auto',
                    className,
                )}
                style={
                    {
                        '--scroll-shadow-size': `${size / 4}rem`,
                        ...style,
                    } as CSSProperties
                }
                {...rest}
            >
                {children}
            </div>
        );
    },
);
