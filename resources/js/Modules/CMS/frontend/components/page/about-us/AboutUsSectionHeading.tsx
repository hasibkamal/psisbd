import type { ReactNode } from 'react';

interface AboutUsSectionHeadingProps {
    id: string;
    title: string;
    description: ReactNode;
    tone?: 'light' | 'dark';
}

const toneClasses = {
    light: { title: 'text-gray-950', description: 'text-gray-600' },
    dark: { title: 'text-white', description: 'text-gray-300' },
};

/** Split section heading: title on the left, supporting copy on the right from `lg`. */
export default function AboutUsSectionHeading({
    id,
    title,
    description,
    tone = 'light',
}: AboutUsSectionHeadingProps) {
    return (
        <div className="grid gap-3 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <h2
                id={id}
                className={`text-xl font-semibold tracking-tight sm:text-2xl ${toneClasses[tone].title}`}
            >
                {title}
            </h2>
            <p
                className={`text-sm leading-relaxed sm:text-base ${toneClasses[tone].description}`}
            >
                {description}
            </p>
        </div>
    );
}
