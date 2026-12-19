import {
    Label,
    Listbox as HeadlessListbox,
    ListboxButton,
    ListboxOption,
    ListboxOptions,
    Transition,
} from '@headlessui/react';
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid';
import clsx from 'clsx';
import { Fragment } from 'react';
import type {
    InputHTMLAttributes,
    ReactNode,
    TextareaHTMLAttributes,
} from 'react';
import { NumberInput } from '@/Core/Shared/components/number-input';
import type { NumberInputProps } from '@/Core/Shared/components/number-input';

/**
 * Mirrors the literal classes/colors from the Product Category form's field
 * primitives (Modules/Product/admin/components/categories/fields.tsx) so this
 * form's inputs look identical, without coupling the CMS module to it.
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

interface FileFieldProps {
    id: string;
    label: ReactNode;
    accept?: string;
    preview?: string | null;
    error?: string;
    onChange: (file: File | null) => void;
}

export function FileField({
    id,
    label,
    accept = 'image/*',
    preview,
    error,
    onChange,
}: FileFieldProps) {
    return (
        <div className="flex flex-col">
            <label htmlFor={id} className="text-sm text-gray-800">
                {label}
            </label>
            <div className="mt-1.5 flex flex-col">
                <input
                    id={id}
                    type="file"
                    accept={accept}
                    onChange={(e) => onChange(e.target.files?.[0] ?? null)}
                    className="block w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-start text-gray-800 transition-colors duration-200 ease-in-out outline-none file:mr-3 file:rounded-md file:border-0 file:bg-[#E5E5E5] file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-gray-800 hover:border-gray-400 focus:border-primary-600 focus:outline-none"
                />
            </div>
            {preview && (
                <img
                    src={preview}
                    alt="Preview"
                    className="mt-3 h-24 w-24 rounded-md object-cover"
                />
            )}
            {error && <p className="mt-1 text-xs text-error">{error}</p>}
        </div>
    );
}

export interface SelectFieldOption {
    value: string;
    label: string;
}

interface SelectFieldProps {
    id: string;
    label: ReactNode;
    data: SelectFieldOption[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    error?: string;
}

export function SelectField({
    id,
    label,
    data,
    value,
    onChange,
    placeholder,
    error,
}: SelectFieldProps) {
    const selected = data.find((item) => item.value === value) ?? null;

    return (
        <div className="flex flex-col">
            <HeadlessListbox value={value} onChange={onChange}>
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
