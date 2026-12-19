import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/Core/Shared/components/collapsible';

// ── Accordion Context ─────────────────────────────────────────────────────

interface AccordionContextValue {
    value: string;
    onChange: (value: string) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordionCtx() {
    const ctx = useContext(AccordionContext);

    if (!ctx) {
        throw new Error('Accordion context missing');
    }

    return ctx;
}

// ── AccordionItem Context ─────────────────────────────────────────────────

const AccordionItemContext = createContext<string>('');

// ── Components ────────────────────────────────────────────────────────────

interface AccordionProps {
    value: string;
    onChange: (value: string) => void;
    children: ReactNode;
    className?: string;
}

export function Accordion({
    value,
    onChange,
    children,
    className,
}: AccordionProps) {
    return (
        <AccordionContext.Provider value={{ value, onChange }}>
            <div className={className} data-accordion>
                {children}
            </div>
        </AccordionContext.Provider>
    );
}

interface AccordionItemProps {
    value: string;
    children: ReactNode | ((props: { open: boolean }) => ReactNode);
    className?: string | ((props: { open: boolean }) => string);
}

export function AccordionItem({
    value,
    children,
    className,
}: AccordionItemProps) {
    const ctx = useAccordionCtx();
    const isOpen = ctx.value === value;

    return (
        <AccordionItemContext.Provider value={value}>
            <Collapsible
                open={isOpen}
                onOpenChange={(open) => {
                    if (open) {
                        ctx.onChange(value);
                    } else {
                        ctx.onChange('');
                    }
                }}
                className={
                    typeof className === 'function'
                        ? className({ open: isOpen })
                        : className
                }
                data-state={isOpen ? 'open' : undefined}
            >
                {typeof children === 'function'
                    ? children({ open: isOpen })
                    : children}
            </Collapsible>
        </AccordionItemContext.Provider>
    );
}

type AccordionButtonChildren =
    | ReactNode
    | ((params: { open: boolean }) => ReactNode);
type AccordionButtonClassName =
    | string
    | ((params: { open: boolean }) => string);

interface AccordionButtonProps {
    children?: AccordionButtonChildren;
    className?: AccordionButtonClassName;
    disabled?: boolean;
}

export function AccordionButton({
    children,
    className,
    disabled,
}: AccordionButtonProps) {
    const itemValue = useContext(AccordionItemContext);
    const ctx = useAccordionCtx();
    const isActive = ctx.value === itemValue;

    return (
        <CollapsibleTrigger asChild disabled={disabled}>
            <button
                data-accordion-control
                aria-expanded={isActive}
                className={
                    typeof className === 'function'
                        ? className({ open: isActive })
                        : className
                }
            >
                {typeof children === 'function'
                    ? children({ open: isActive })
                    : children}
            </button>
        </CollapsibleTrigger>
    );
}

interface AccordionPanelProps {
    children?: ReactNode | ((props: { open: boolean }) => ReactNode);
    className?: string | ((props: { open: boolean }) => string);
}

export function AccordionPanel({ children, className }: AccordionPanelProps) {
    const itemValue = useContext(AccordionItemContext);
    const ctx = useAccordionCtx();
    const isActive = ctx.value === itemValue;

    return (
        <CollapsibleContent>
            <div
                className={
                    typeof className === 'function'
                        ? className({ open: isActive })
                        : className
                }
            >
                {typeof children === 'function'
                    ? children({ open: isActive })
                    : children}
            </div>
        </CollapsibleContent>
    );
}
