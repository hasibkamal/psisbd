import type { InputHTMLAttributes } from 'react';

import { cn } from '@/Core/Shared/utils/utils';
import type { ContactUsFormField } from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

interface ContactUsFieldProps extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'id' | 'name' | 'value' | 'onChange' | 'onBlur'
> {
    field: ContactUsFormField;
    label: string;
    value: string;
    error?: string;
    required?: boolean;
    onValueChange: (field: ContactUsFormField, value: string) => void;
    onFieldBlur?: (field: ContactUsFormField) => void;
}

export const contactInputClass =
    'mt-2 w-full rounded-xl border bg-gray-50 px-4 text-sm text-gray-900 transition-colors placeholder:text-gray-400 focus:bg-white focus:ring-4 focus:outline-none';

export const contactInputStateClass = (error?: string) =>
    error
        ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-500/10'
        : 'border-gray-200 hover:border-gray-300 focus:border-primary/50 focus:ring-primary/10';

/** Labelled text input with an "Optional" hint and an inline, announced error. */
export default function ContactUsField({
    field,
    label,
    value,
    error,
    required = false,
    onValueChange,
    onFieldBlur,
    className,
    ...inputProps
}: ContactUsFieldProps) {
    const id = `contact-${field}`;
    const errorId = `${id}-error`;

    return (
        <div className={cn('min-w-0', className)}>
            <label
                htmlFor={id}
                className="flex items-baseline justify-between gap-2 text-sm font-medium text-gray-900"
            >
                <span>
                    {label}
                    {required && (
                        <span aria-hidden="true" className="text-electric-600">
                            {' '}
                            *
                        </span>
                    )}
                </span>
                {!required && (
                    <span className="text-xs font-normal text-gray-400">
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
                onBlur={() => onFieldBlur?.(field)}
                className={cn(
                    contactInputClass,
                    'h-12',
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
