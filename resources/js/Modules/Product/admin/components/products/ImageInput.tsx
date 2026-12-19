import { XMarkIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import type React from 'react';
import { useEffect, useMemo, useState } from 'react';

import {
    formatMegabytes,
    IMAGE_FILE_MAX_BYTES,
} from '../../composables/products/validationLimits';

export interface ImageInputProps {
    id: string;
    label: string;
    file: File | null;
    existingUrl?: string | null;
    error?: string;
    onChange: (file: File | null) => void;
}

/** A single image picker with a size gate and preview, matching the request's `max:2048` rule. */
export function ImageInput({
    id,
    label,
    file,
    existingUrl,
    error,
    onChange,
}: ImageInputProps) {
    const [sizeError, setSizeError] = useState<string | null>(null);

    const previewUrl = useMemo(
        () => (file ? URL.createObjectURL(file) : null),
        [file],
    );

    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const picked = e.target.files?.[0] ?? null;
        e.target.value = '';

        if (picked && picked.size > IMAGE_FILE_MAX_BYTES) {
            setSizeError(
                `Image must be ${formatMegabytes(IMAGE_FILE_MAX_BYTES)} or smaller.`,
            );

            return;
        }

        setSizeError(null);
        onChange(picked);
    };

    const shownUrl = previewUrl ?? existingUrl ?? null;
    const message = sizeError ?? error;

    return (
        <div className="flex flex-col">
            <label htmlFor={id} className="text-sm font-medium text-gray-700">
                {label} (max {formatMegabytes(IMAGE_FILE_MAX_BYTES)})
            </label>
            <div
                className={clsx(
                    'mt-1.5 flex h-9.5 items-stretch overflow-hidden rounded-lg border transition-colors',
                    message
                        ? 'border-error'
                        : 'border-gray-300 hover:border-gray-400',
                )}
            >
                <label
                    htmlFor={id}
                    className="flex shrink-0 cursor-pointer items-center bg-gray-100 px-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200"
                >
                    Choose File
                    <input
                        id={id}
                        type="file"
                        accept="image/jpeg,image/png,image/jpg,image/gif,image/webp"
                        className="hidden"
                        onChange={handleChange}
                    />
                </label>
                <div className="flex min-w-0 flex-1 items-center px-3">
                    <span
                        className={clsx(
                            'truncate text-sm',
                            file ? 'text-gray-800' : 'text-gray-400',
                        )}
                    >
                        {file?.name ??
                            (existingUrl ? 'Current image' : 'No file chosen')}
                    </span>
                </div>
            </div>
            {message && <p className="mt-1 text-xs text-error">{message}</p>}
            {shownUrl && (
                <div className="group relative mt-3 size-24 shrink-0 rounded-lg">
                    <img
                        src={shownUrl}
                        alt={`${label} preview`}
                        className="h-full w-full rounded-lg border border-gray-200 object-cover"
                    />
                    {file && (
                        <button
                            type="button"
                            onClick={() => onChange(null)}
                            className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm"
                        >
                            <XMarkIcon className="size-3.5" />
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
