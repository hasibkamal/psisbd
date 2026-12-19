import type { InputHTMLAttributes } from 'react';

import { cn } from '@/Core/Shared/utils/utils';
import type { ContactUsFormField } from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

interface ContactUsFieldProps extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'id' | 'name' | 'value' | 'onChange'
> {
    field: ContactUsFormField;
    label: string;
    value: string;
    error?: string;
    required?: boolean;
    onValueChange: (field: ContactUsFormField, value: string) => void;
}

export const contactInputClass =
    'mt-1.5 w-full border bg-white px-3 text-sm text-gray-950 transition-colors placeholder:text-gray-400 focus:ring-2 focus:outline-none';

export const contactInputStateClass = (error?: string) =>
    error
        ? 'border-red-500 focus:ring-red-500/20'
        : 'border-gray-300 hover:border-gray-400 focus:border-gray-950 focus:ring-primary/30';

/** Labelled text input with an "Optional" hint and an inline, announced error. */
export default function ContactUsField({
    field,
    label,
    value,
    error,
    required = false,
    onValueChange,
    className,
    ...inputProps
}: ContactUsFieldProps) {
    const id = `contact-${field}`;
    const errorId = `${id}-error`;

    return (
        <div className={cn('min-w-0', className)}>
            <label
                htmlFor={id}
                className="flex items-baseline justify-between gap-2 text-sm font-medium text-gray-950"
            >
                <span>
                    {label}
                    {required && (
                        <span aria-hidden="true" className="text-primary-700">
                            {' '}
                            *
                        </span>
                    )}
                </span>
                {!required && (
                    <span className="text-xs font-normal text-gray-500">
                        Optional
                    </span>
                )}
            </label>
            <input
                id={id}
                name={field}
                data-contact-field={field}
                value={value}
                required={required}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                onChange={(event) => onValueChange(field, event.target.value)}
                className={cn(
                    contactInputClass,
                    'h-11',
                    contactInputStateClass(error),
                )}
                {...inputProps}
            />
            {error && (
                <p id={errorId} className="mt-1.5 text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
