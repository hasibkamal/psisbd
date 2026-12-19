import { ArrowUpTrayIcon, PhotoIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { NumberInput } from '@/Core/Shared/components/number-input';
import type { NumberInputProps } from '@/Core/Shared/components/number-input';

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
    label?: ReactNode;
    error?: string;
    children: ReactNode;
}

function FieldWrapper({ id, label, error, children }: FieldWrapperProps) {
    return (
        <div className="flex flex-col">
            {label && (
                <label htmlFor={id} className="mb-1.5 text-sm text-gray-800">
                    {label}
                </label>
            )}
            <div className="flex flex-col">{children}</div>
            {error && <p className="mt-1 text-xs text-error">{error}</p>}
        </div>
    );
}

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    id: string;
    label: ReactNode;
    error?: string;
}

export function TextField({ id, label, error, className, ...props }: TextFieldProps) {
    return (
        <FieldWrapper id={id} label={label} error={error}>
            <input id={id} className={clsx(fieldClasses(error), className)} {...props} />
        </FieldWrapper>
    );
}

interface NumberFieldProps extends Omit<NumberInputProps, 'unstyled'> {
    id: string;
    label: ReactNode;
    error?: string;
}

export function NumberField({ id, label, error, className, ...props }: NumberFieldProps) {
    return (
        <FieldWrapper id={id} label={label} error={error}>
            <NumberInput id={id} unstyled className={clsx(fieldClasses(error), className)} {...props} />
        </FieldWrapper>
    );
}

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    id: string;
    label?: ReactNode;
    error?: string;
}

export function TextareaField({ id, label, error, className, ...props }: TextareaFieldProps) {
    return (
        <FieldWrapper id={id} label={label} error={error}>
            <textarea id={id} className={clsx(fieldClasses(error), 'resize-none', className)} {...props} />
        </FieldWrapper>
    );
}

interface FileFieldProps {
    id: string;
    label: ReactNode;
    accept?: string;
    preview?: string | null;
    previewClassName?: string;
    error?: string;
    onChange: (file: File | null) => void;
}

export function FileField({ id, label, accept, preview, previewClassName, error, onChange }: FileFieldProps) {
    return (
        <div className="flex flex-col">
            <label htmlFor={id} className="text-sm text-gray-800">
                {label}
            </label>
            <div className="mt-1.5 flex flex-col">
                {preview && <img src={preview} alt={typeof label === 'string' ? label : undefined} className={clsx('mb-2 self-start object-contain', previewClassName)} />}
                <input
                    id={id}
                    type="file"
                    accept={accept}
                    onChange={(e) => onChange(e.target.files?.[0] ?? null)}
                    className="block w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-start text-gray-800 transition-colors duration-200 ease-in-out outline-none file:mr-3 file:rounded-md file:border-0 file:bg-gray-200 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-gray-800 hover:border-gray-400 focus:border-primary-600 focus:outline-none"
                />
            </div>
            {error && <p className="mt-1 text-xs text-error">{error}</p>}
        </div>
    );
}

interface ImageUploadFieldProps {
    id: string;
    label: string;
    hint: string;
    accept?: string;
    preview?: string | null;
    fileName?: string | null;
    /** Tailwind classes sizing the preview image inside the fixed-height preview panel. */
    imageClassName: string;
    error?: string;
    onChange: (file: File | null) => void;
}

/**
 * Card-style image picker: a fixed-height panel that shows the whole image
 * uncropped (object-contain) at its natural aspect ratio, with an
 * upload/change button and the chosen file name underneath.
 */
export function ImageUploadField({ id, label, hint, accept, preview, fileName, imageClassName, error, onChange }: ImageUploadFieldProps) {
    return (
        <div className="flex flex-col">
            <div className={clsx('flex h-full flex-col rounded-xl border bg-white p-4', error ? 'border-error' : 'border-gray-200')}>
                <div>
                    <p className="text-sm font-medium text-gray-800">{label}</p>
                    <p className="mt-0.5 text-xs text-gray-500">{hint}</p>
                </div>

                <div className="mt-3 flex h-40 items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 p-4">
                    {preview ? (
                        <img src={preview} alt={label} className={clsx('object-contain', imageClassName)} />
                    ) : (
                        <div className="flex flex-col items-center text-gray-400">
                            <PhotoIcon className="size-10" strokeWidth={1} />
                            <span className="mt-1 text-xs">No {label.toLowerCase()} uploaded</span>
                        </div>
                    )}
                </div>

                <div className="mt-3 flex items-center gap-3">
                    <label
                        htmlFor={id}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:border-primary-600 hover:text-primary-700"
                    >
                        <ArrowUpTrayIcon className="size-4" />
                        {preview ? 'Change' : 'Upload'}
                    </label>
                    <span className="truncate text-xs text-gray-500">{fileName ?? (preview ? 'Current file' : 'No file chosen')}</span>
                    <input id={id} type="file" accept={accept} className="sr-only" onChange={(e) => onChange(e.target.files?.[0] ?? null)} />
                </div>
            </div>
            {error && <p className="mt-1 text-xs text-error">{error}</p>}
        </div>
    );
}
