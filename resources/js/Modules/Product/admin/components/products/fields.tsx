import {
    Combobox,
    ComboboxButton,
    ComboboxInput,
    ComboboxOption,
    ComboboxOptions,
    Label,
    Listbox as HeadlessListbox,
    ListboxButton,
    ListboxOption,
    ListboxOptions,
    Transition,
} from '@headlessui/react';
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid';
import clsx from 'clsx';
import { Fragment, useState } from 'react';
import type {
    InputHTMLAttributes,
    ReactNode,
    TextareaHTMLAttributes,
} from 'react';
import { NumberInput } from '@/Core/Shared/components/number-input';
import type { NumberInputProps } from '@/Core/Shared/components/number-input';

export const fieldClasses = (error?: string) =>
    clsx(
        'block w-full appearance-none bg-transparent tracking-wide transition-colors duration-200 ease-in-out outline-none placeholder:font-light focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 disabled:select-none',
        'rounded-lg border px-3 py-2 text-start text-gray-800 placeholder:text-gray-400',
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
            <label htmlFor={id} className="text-sm font-medium text-gray-700">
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
                        <Label htmlFor={id} className="text-sm font-medium text-gray-700">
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
                                        <span className="text-gray-400">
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
                                    className="absolute z-100 max-h-60 w-(--button-width) overflow-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg shadow-gray-200/50 outline-none"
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
                                                        'bg-gray-50',
                                                    isSelected
                                                        ? 'bg-primary-600 text-white'
                                                        : 'text-gray-800',
                                                )
                                            }
                                        >
                                            {({ selected: isSelected }) => (
                                                <>
                                                    <span className="block truncate text-sm">
                                                        {item.label}
                                                    </span>
                                                    {isSelected && (
                                                        <span className="absolute inset-y-0 right-0 flex items-center pr-3">
                                                            <CheckIcon
                                                                className="size-4"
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

interface SearchableSelectProps {
    id: string;
    label: ReactNode;
    data: ListboxOptionItem[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    error?: string;
    disabled?: boolean;
}

/** Single-select dropdown with a type-to-filter input, backed by Headless UI's Combobox. */
export function SearchableSelect({
    id,
    label,
    data,
    value,
    onChange,
    placeholder,
    error,
    disabled,
}: SearchableSelectProps) {
    const [query, setQuery] = useState('');
    const selected = data.find((item) => item.value === value) ?? null;

    const filtered =
        query === ''
            ? data
            : data.filter((item) =>
                  item.label.toLowerCase().includes(query.toLowerCase()),
              );

    return (
        <div className="flex flex-col">
            <Combobox
                value={selected}
                onChange={(item: ListboxOptionItem | null) => onChange(item?.value ?? '')}
                disabled={disabled}
                by="value"
            >
                {({ open }) => (
                    <>
                        <Label htmlFor={id} className="text-sm font-medium text-gray-700">
                            {label}
                        </Label>

                        <div className="relative mt-1.5">
                            <ComboboxInput
                                id={id}
                                className={fieldClasses(error)}
                                displayValue={(item: ListboxOptionItem | null) => item?.label ?? ''}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={placeholder}
                                autoComplete="off"
                            />
                            <ComboboxButton className="absolute inset-y-0 right-0 flex items-center pr-3">
                                <ChevronDownIcon
                                    className={clsx(
                                        'size-5 shrink-0 text-gray-400 transition-transform',
                                        open && 'rotate-180',
                                    )}
                                />
                            </ComboboxButton>

                            <Transition
                                as={Fragment}
                                enter="transition ease-out"
                                enterFrom="opacity-0 translate-y-2"
                                enterTo="opacity-100 translate-y-0"
                                leave="transition ease-in"
                                leaveFrom="opacity-100 translate-y-0"
                                leaveTo="opacity-0 translate-y-2"
                                afterLeave={() => setQuery('')}
                            >
                                <ComboboxOptions
                                    anchor={{ to: 'bottom end', gap: 8 }}
                                    modal={false}
                                    className="absolute z-100 max-h-60 w-(--input-width) overflow-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg shadow-gray-200/50 outline-none"
                                >
                                    {filtered.length === 0 ? (
                                        <div className="px-4 py-2 text-sm text-gray-400">
                                            No results
                                        </div>
                                    ) : (
                                        filtered.map((item) => (
                                            <ComboboxOption
                                                key={item.value}
                                                value={item}
                                                className={({
                                                    selected: isSelected,
                                                    focus,
                                                }) =>
                                                    clsx(
                                                        'relative cursor-pointer py-2 pr-10 pl-4 transition-colors outline-none select-none',
                                                        focus &&
                                                            !isSelected &&
                                                            'bg-gray-50',
                                                        isSelected
                                                            ? 'bg-primary-600 text-white'
                                                            : 'text-gray-800',
                                                    )
                                                }
                                            >
                                                {({ selected: isSelected }) => (
                                                    <>
                                                        <span className="block truncate text-sm">
                                                            {item.label}
                                                        </span>
                                                        {isSelected && (
                                                            <span className="absolute inset-y-0 right-0 flex items-center pr-3">
                                                                <CheckIcon
                                                                    className="size-4"
                                                                    aria-hidden="true"
                                                                />
                                                            </span>
                                                        )}
                                                    </>
                                                )}
                                            </ComboboxOption>
                                        ))
                                    )}
                                </ComboboxOptions>
                            </Transition>
                        </div>
                    </>
                )}
            </Combobox>
            {error && <p className="mt-1 text-xs text-error">{error}</p>}
        </div>
    );
}

interface CheckboxFieldProps {
    id: string;
    label: ReactNode;
    checked: boolean;
    onChange: (checked: boolean) => void;
    error?: string;
}

export function CheckboxField({
    id,
    label,
    checked,
    onChange,
    error,
}: CheckboxFieldProps) {
    return (
        <div className="flex flex-col">
            <label
                htmlFor={id}
                className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-gray-700"
            >
                <input
                    id={id}
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onChange(e.target.checked)}
                    className="size-4 rounded border-gray-300 text-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
                />
                {label}
            </label>
            {error && <p className="mt-1 text-xs text-error">{error}</p>}
        </div>
    );
}