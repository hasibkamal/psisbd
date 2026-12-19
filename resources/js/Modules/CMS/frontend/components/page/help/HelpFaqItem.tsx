import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';

import { cn } from '@/Core/Shared/utils/utils';
import type { HelpQuestion } from '@/Modules/CMS/frontend/types/page/help/help';

export default function HelpFaqItem({ question, answer }: HelpQuestion) {
    const [isOpen, setIsOpen] = useState(false);
    const id = useId();
    const triggerId = `${id}-trigger`;
    const panelId = `${id}-panel`;

    return (
        <div
            className={cn(
                'rounded-sm border bg-white transition-[border-color,box-shadow] duration-200',
                isOpen
                    ? 'border-primary/40 shadow-md shadow-gray-900/5'
                    : 'border-gray-200 hover:border-gray-300',
            )}
        >
            <h3>
                <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setIsOpen((open) => !open)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-sm px-4 py-3.5 text-left focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:outline-none sm:px-5 sm:py-4"
                >
                    <span className="min-w-0 text-sm font-medium text-gray-900 sm:text-[15px]">
                        {question}
                    </span>
                    <span
                        aria-hidden="true"
                        className={cn(
                            'flex size-7 shrink-0 items-center justify-center transition-colors duration-200',
                            isOpen
                                ? 'bg-primary text-white'
                                : 'bg-gray-100 text-gray-500',
                        )}
                    >
                        <ChevronDown
                            className={cn(
                                'size-4 transition-transform duration-300',
                                isOpen && 'rotate-180',
                            )}
                        />
                    </span>
                </button>
            </h3>

            {/* Animates height via grid rows; `inert` keeps collapsed links out of the tab order. */}
            <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                inert={!isOpen}
                className={cn(
                    'grid transition-[grid-template-rows] duration-300 ease-out',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
            >
                <div className="overflow-hidden">
                    <p className="border-t border-gray-100 px-4 pt-3 pb-4 text-sm leading-relaxed text-gray-600 sm:px-5 sm:pb-5">
                        {answer}
                    </p>
                </div>
            </div>
        </div>
    );
}
