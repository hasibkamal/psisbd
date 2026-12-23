import type { LucideIcon } from 'lucide-react';
import { createElement, useState } from 'react';

import { cn } from '@/Core/Shared/utils/utils';

interface ConsultationMediaProps {
    imageUrl: string | null;
    Icon: LucideIcon;
    /** Sizes the fallback icon for the space available. */
    size?: 'sm' | 'md' | 'lg';
    /** Above-the-fold images load straight away. */
    eager?: boolean;
    className?: string;
}

const ICON_SIZES = {
    sm: {
        mark: 'h-20 w-20 -right-3 -bottom-3',
        tile: 'h-10 w-10',
        glyph: 'h-5 w-5',
    },
    md: {
        mark: 'h-32 w-32 -right-4 -bottom-4',
        tile: 'h-12 w-12',
        glyph: 'h-6 w-6',
    },
    lg: {
        mark: 'h-64 w-64 -right-10 -bottom-10',
        tile: 'h-16 w-16',
        glyph: 'h-8 w-8',
    },
};

/**
 * The consultation's image, or (none uploaded, or it fails to load) a branded blueprint panel with
 * the consultation's icon, so cards and headers never show an empty box. Decorative: the name is
 * always printed next to it.
 */
export default function ConsultationMedia({
    imageUrl,
    Icon,
    size = 'md',
    eager = false,
    className,
}: ConsultationMediaProps) {
    const [failed, setFailed] = useState(false);
    const sizes = ICON_SIZES[size];

    return (
        <div
            aria-hidden="true"
            className={cn(
                'relative isolate overflow-hidden bg-gradient-to-br from-primary-700 via-primary-800 to-primary-950',
                className,
            )}
        >
            {imageUrl && !failed ? (
                <img
                    src={imageUrl}
                    alt=""
                    loading={eager ? 'eager' : 'lazy'}
                    decoding="async"
                    onError={() => setFailed(true)}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
            ) : (
                <>
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.07)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_80%)] bg-[size:28px_28px]" />
                    <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-electric-500/25 blur-3xl" />
                    {createElement(Icon, {
                        strokeWidth: 0.8,
                        className: `absolute text-white/10 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-6 ${sizes.mark}`,
                    })}
                    <span
                        className={`absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-white/10 text-electric-300 ring-1 ring-white/20 backdrop-blur-sm ${sizes.tile}`}
                    >
                        {createElement(Icon, {
                            strokeWidth: 1.6,
                            className: sizes.glyph,
                        })}
                    </span>
                </>
            )}
        </div>
    );
}
