import { ArrowRight } from 'lucide-react';

import { cn } from '@/Core/Shared/utils/utils';
import type { HelpTopic } from '@/Modules/CMS/frontend/types/page/help/help';

interface HelpTopicCardProps {
    topic: HelpTopic;
    className?: string;
}

/** Jumps to the topic's FAQ section. Icon beside the copy on phones, stacked above it from `sm`. */
export default function HelpTopicCard({
    topic,
    className,
}: HelpTopicCardProps) {
    const { id, title, description, Icon, questions } = topic;
    const questionCount = `${questions.length} question${questions.length === 1 ? '' : 's'}`;

    return (
        <a
            href={`#${id}`}
            className={cn(
                'group flex min-w-0 gap-4 rounded-sm border border-gray-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-gray-900/5 focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:outline-none sm:flex-col sm:gap-0 sm:p-5',
                className,
            )}
        >
            <span className="flex size-10 shrink-0 items-center justify-center bg-primary/10 text-primary ring-1 ring-primary/15 transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                <Icon className="size-5" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col sm:mt-4">
                <span className="text-[15px] font-semibold text-gray-900">
                    {title}
                </span>
                <span className="mt-1 text-sm leading-relaxed text-gray-500">
                    {description}
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 transition-colors group-hover:text-primary sm:mt-auto sm:pt-4">
                    {questionCount}
                    <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
            </span>
        </a>
    );
}
