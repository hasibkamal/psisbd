import {
    Label,
    Listbox as HeadlessListbox,
    ListboxButton,
    ListboxOption,
    ListboxOptions,
    Transition,
} from '@headlessui/react';
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid';
import { CalendarIcon } from '@heroicons/react/24/solid';
import clsx from 'clsx';
import flatpickr from 'flatpickr';
import type { Instance } from 'flatpickr/dist/types/instance';
import { Fragment, useEffect, useRef } from 'react';
import type {
    InputHTMLAttributes,
    ReactNode,
    TextareaHTMLAttributes,
} from 'react';
import { NumberInput } from '@/Core/Shared/components/number-input';
import type { NumberInputProps } from '@/Core/Shared/components/number-input';

import 'flatpickr/dist/themes/light.css';

/**
 * Field styling replicates the legacy KYC form's Input/Textarea
 * (app/src/components/ui/Form/Input.tsx, Textarea.tsx) exactly, using the
 * same literal Tailwind utilities, recolored to this app's primary ramp
 * (navy, `data-theme-primary="navy"`) and error palette — independent of
 * this app's shadcn primitives.
 */
const fieldClasses = (error?: string) =>
    clsx(
        'block w-full appearance-none bg-transparent tracking-wide transition-colors duration-200 ease-in-out outline-none placeholder:font-light focus:outline-none disabled:select-none',
        'rounded-lg border px-3 py-2 text-start text-gray-800 placeholder:text-gray-600',
        error
            ? 'border-error'
            : 'peer border-gray-300 hover:border-gray-400 focus:border-primary-600',
    );

interface FieldWrapperProps {
    id: string;
    label: ReactNode;
    error?: string;
    children: ReactNode;
}

function FieldWrapper({ id, label, error, children }: FieldWrapperProps) {
    return (
        <div className="flex flex-col">
            <label htmlFor={id} className="text-sm text-gray-800">
                {label}
            </label>
            <div className="mt-1.5 flex flex-col">{children}</div>
            {error && <p className="mt-1 text-xs text-error">{error}</p>}
        </div>
    );
}

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    id: string;
    label: ReactNode;
    error?: string;
}

export function TextField({
    id,
    label,
    error,
    className,
    ...props
}: TextFieldProps) {
    return (
        <FieldWrapper id={id} label={label} error={error}>
            <input
                id={id}
                className={clsx(fieldClasses(error), className)}
                {...props}
            />
        </FieldWrapper>
    );
}

interface NumberFieldProps extends Omit<NumberInputProps, 'unstyled'> {
    id: string;
    label: ReactNode;
    error?: string;
}

export function NumberField({
    id,
    label,
    error,
    className,
    ...props
}: NumberFieldProps) {
    return (
        <FieldWrapper id={id} label={label} error={error}>
            <NumberInput
                id={id}
                unstyled
                className={clsx(fieldClasses(error), className)}
                {...props}
            />
        </FieldWrapper>
    );
}

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    id: string;
    label: ReactNode;
    error?: string;
}

export function TextareaField({
    id,
    label,
    error,
    className,
    ...props
}: TextareaFieldProps) {
    return (
        <FieldWrapper id={id} label={label} error={error}>
            <textarea
                id={id}
                className={clsx(fieldClasses(error), 'resize-none', className)}
                {...props}
            />
        </FieldWrapper>
    );
}

interface DateFieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    error?: string;
}

/**
 * Faithful port of the legacy KYC form's DatePicker
 * (app/src/components/shared/form/Datepicker.tsx) — a flatpickr-driven,
 * calendar-icon-prefixed readonly input with a popup calendar, not a
 * native <input type="date">.
 */
export function DateField({
    id,
    label,
    value,
    onChange,
    placeholder = 'Choose date...',
    error,
}: DateFieldProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const fpRef = useRef<Instance | null>(null);
    const onChangeRef = useRef(onChange);

    useEffect(() => {
        onChangeRef.current = onChange;
    }, [onChange]);

    useEffect(() => {
        if (!inputRef.current) {
            return;
        }

        fpRef.current = flatpickr(inputRef.current, {
            dateFormat: 'Y-m-d',
            disableMobile: true,
            onChange: (_dates, dateStr) => onChangeRef.current(dateStr),
        });

        return () => {
            fpRef.current?.destroy();
            fpRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (fpRef.current && fpRef.current.input.value !== value) {
            fpRef.current.setDate(value, false);
        }
    }, [value]);

    return (
        <div className="flex flex-col">
            <label htmlFor={id} className="text-sm text-gray-800">
                {label}
            </label>
            <div className="relative mt-1.5">
                <span className="pointer-events-none absolute top-0 left-0 flex h-full w-9 items-center justify-center text-gray-400">
                    <CalendarIcon className="size-5" />
                </span>
                <input
                    ref={inputRef}
                    id={id}
                    readOnly
                    placeholder={placeholder}
                    className={clsx(
                        'block w-full cursor-pointer appearance-none bg-transparent tracking-wide transition-colors duration-200 ease-in-out outline-none placeholder:font-light placeholder:text-gray-600',
                        'rounded-lg border py-2 pr-3 pl-9 text-start text-gray-800',
                        error
                            ? 'border-error'
                            : 'border-gray-300 hover:border-gray-400 focus:border-primary-600',
                    )}
                />
            </div>
            {error && <p className="mt-1 text-xs text-error">{error}</p>}
        </div>
    );
}

/**
 * Faithful port of the legacy KYC form's custom dropdown
 * (app/src/components/shared/form/StyledListbox.tsx) — a headlessui Listbox
 * with its own popup panel, not a native <select> and not this app's shadcn
 * Select. Same literal classes/colors as the source component.
 */
export interface ListboxOptionItem {
    value: string;
    label: string;
}

interface ListboxProps {
    id: string;
    label: ReactNode;
    data: ListboxOptionItem[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    error?: string;
    disabled?: boolean;
}

export function Listbox({
    id,
    label,
    data,
    value,
    onChange,
    placeholder,
    error,
    disabled,
}: ListboxProps) {
    const selected = data.find((item) => item.value === value) ?? null;

    return (
        <div className="flex flex-col">
            <HeadlessListbox
                value={value}
                onChange={onChange}
                disabled={disabled}
            >
                {({ open }) => (
                    <>
                        <Label htmlFor={id} className="text-sm text-gray-800">
                            {label}
                        </Label>

                        <div className="relative mt-1.5">
                            <ListboxButton
                                id={id}
                                className={clsx(
                                    'block w-full appearance-none bg-transparent tracking-wide transition-colors duration-200 ease-in-out outline-none disabled:cursor-not-allowed disabled:opacity-60 disabled:select-none',
                                    'flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-start',
                                    error
                                        ? 'border-error'
                                        : 'border-gray-300 hover:border-gray-400 focus:border-primary-600',
                                )}
                            >
                                <span className="block truncate">
                                    {selected ? (
                                        <span className="text-gray-800">
                                            {selected.label}
                                        </span>
                                    ) : (
                                        <span className="text-gray-600">
                                            {placeholder}
                                        </span>
                                    )}
                                </span>
                                <ChevronDownIcon
                                    className={clsx(
                                        'size-5 shrink-0 text-gray-400 transition-transform',
                                        open && 'rotate-180',
                                    )}
                                />
                            </ListboxButton>

                            <Transition
                                as={Fragment}
                                enter="transition ease-out"
                                enterFrom="opacity-0 translate-y-2"
                                enterTo="opacity-100 translate-y-0"
                                leave="transition ease-in"
                                leaveFrom="opacity-100 translate-y-0"
                                leaveTo="opacity-0 translate-y-2"
                            >
                                <ListboxOptions
                                    anchor={{ to: 'bottom end', gap: 8 }}
                                    modal={false}
                                    className="absolute z-100 max-h-60 w-(--button-width) overflow-auto rounded-lg border border-gray-300 bg-white py-1 shadow-lg shadow-gray-200/50 outline-none"
                                >
                                    {data.map((item) => (
                                        <ListboxOption
                                            key={item.value}
                                            value={item.value}
                                            className={({
                                                selected: isSelected,
                                                focus,
                                            }) =>
                                                clsx(
                                                    'relative cursor-pointer py-2 pr-10 pl-4 transition-colors outline-none select-none',
                                                    focus &&
                                                        !isSelected &&
                                                        'bg-gray-100',
                                                    isSelected
                                                        ? 'bg-primary-600 text-white'
                                                        : 'text-gray-800',
                                                )
                                            }
                                        >
                                            {({ selected: isSelected }) => (
                                                <>
                                                    <span className="block truncate">
                                                        {item.label}
                                                    </span>
                                                    {isSelected && (
                                                        <span className="absolute inset-y-0 right-0 flex items-center pr-3">
                                                            <CheckIcon
                                                                className="size-5"
                                                                aria-hidden="true"
                                                            />
                                                        </span>
                                                    )}
                                                </>
                                            )}
                                        </ListboxOption>
                                    ))}
                                </ListboxOptions>
                            </Transition>
                        </div>
                    </>
                )}
            </HeadlessListbox>
            {error && <p className="mt-1 text-xs text-error">{error}</p>}
        </div>
    );
}
