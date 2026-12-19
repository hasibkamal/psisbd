import { cn } from '@/Core/Shared/utils/utils';
import HelpTopicCard from '@/Modules/CMS/frontend/components/page/help/HelpTopicCard';
import type { HelpTopic } from '@/Modules/CMS/frontend/types/page/help/help';

interface HelpTopicGridProps {
    topics: HelpTopic[];
}

/**
 * Keeps five cards from leaving an orphan: two columns from `sm` (the fifth
 * card spans the row), a 3 + 2 split on a six-track grid at `lg`, and a
 * single row of five at `xl`.
 */
const cardSpan = (index: number): string =>
    cn(
        index === 4 && 'sm:col-span-2',
        index < 3 ? 'lg:col-span-2' : 'lg:col-span-3',
        'xl:col-span-1',
    );

export default function HelpTopicGrid({ topics }: HelpTopicGridProps) {
    return (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6 xl:grid-cols-5">
            {topics.map((topic, index) => (
                <HelpTopicCard
                    key={topic.id}
                    topic={topic}
                    className={cardSpan(index)}
                />
            ))}
        </div>
    );
}
