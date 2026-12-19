import HelpFaqItem from '@/Modules/CMS/frontend/components/page/help/HelpFaqItem';
import type { HelpTopic } from '@/Modules/CMS/frontend/types/page/help/help';

interface HelpFaqSectionProps {
    topic: HelpTopic;
}

export default function HelpFaqSection({ topic }: HelpFaqSectionProps) {
    const { id, title, Icon, questions } = topic;
    const headingId = `${id}-heading`;

    return (
        // Scroll margin clears the sticky header when a topic card jumps here.
        <section
            id={id}
            aria-labelledby={headingId}
            className="scroll-mt-36 lg:scroll-mt-40"
        >
            <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center bg-primary/10 text-primary">
                    <Icon className="size-4.5" />
                </span>
                <h2
                    id={headingId}
                    className="min-w-0 text-lg leading-tight font-semibold text-gray-900 sm:text-xl"
                >
                    {title}
                </h2>
            </div>

            <div className="mt-4 space-y-2.5">
                {questions.map(({ question, answer }) => (
                    <HelpFaqItem
                        key={question}
                        question={question}
                        answer={answer}
                    />
                ))}
            </div>
        </section>
    );
}
