import { XMarkIcon } from '@heroicons/react/24/outline';
import {
    ClipboardDocumentListIcon,
    FolderOpenIcon,
    InformationCircleIcon,
    MagnifyingGlassIcon,
    PhotoIcon,
} from '@heroicons/react/24/outline';
import { useForm } from '@inertiajs/react';
import clsx from 'clsx';
import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';

import { RichTextEditor } from '@/Core/Admin/components/RichTextEditor';
import { TagsInput } from '@/Core/Admin/components/TagsInput';
import { isValidWholeNumberInput } from '@/Core/Admin/utils/misc';

import { useProductForm } from '../../composables/products/useProductForm';
import type { CategoryOption } from '../../composables/products/useProductForm';
import {
    formatMegabytes,
    IMAGE_FILE_MAX_BYTES,
    SORT_ORDER_MAX,
} from '../../composables/products/validationLimits';
import type { CreateProductInput, Product } from '../../types/products/product';
import { Card } from './Card';
import {
    CheckboxField,
    NumberField,
    SearchableSelect,
    TextareaField,
    TextField,
} from './fields';
import { ImageInput } from './ImageInput';

const SEO_META_KEYWORDS_MAX_LENGTH = 500;

interface ProductEditFormProps {
    product: Product;
}

export function ProductEditForm({ product }: ProductEditFormProps) {
    const { data, setData, put, errors, transform, clearErrors } =
        useForm<CreateProductInput>({
            category_id: product.category_id ?? null,
            name: product.name,
            description: product.description ?? '',
            specifications:
                typeof product.specifications === 'string'
                    ? product.specifications
                    : '',
            sort_order: product.sort_order?.toString() ?? '',
            is_featured: product.is_featured,
            status: product.status,
            seo_meta_title: product.seo_meta_title ?? '',
            seo_meta_keywords: product.seo_meta_keywords ?? '',
            seo_meta_description: product.seo_meta_description ?? '',
            seo_canonical_url: product.seo_canonical_url ?? '',
            seo_og_title: product.seo_og_title ?? '',
            seo_og_description: product.seo_og_description ?? '',
            seo_og_image: null,
            image: null,
        });

    // Client-side size gate for the OG image input, mirroring the request's
    // `seo_og_image` (max:2048) rule so an oversized pick is rejected before it
    // ever reaches form state. The product image has its own gate inside ImageInput.
    const [ogImageError, setOgImageError] = useState<string | null>(null);

    const handleOgImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        e.target.value = '';

        if (file && file.size > IMAGE_FILE_MAX_BYTES) {
            setOgImageError(
                `Image must be ${formatMegabytes(IMAGE_FILE_MAX_BYTES)} or smaller.`,
            );

            return;
        }

        setOgImageError(null);
        setData('seo_og_image', file);
    };

    const ogImagePreviewUrl = useMemo(
        () =>
            data.seo_og_image ? URL.createObjectURL(data.seo_og_image) : null,
        [data.seo_og_image],
    );

    useEffect(() => {
        return () => {
            if (ogImagePreviewUrl) {
                URL.revokeObjectURL(ogImagePreviewUrl);
            }
        };
    }, [ogImagePreviewUrl]);

    const { categories } = useProductForm();

    const handleCategoryChange = (value: string) => {
        setData('category_id', value ? Number(value) : null);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const submitter = (e.nativeEvent as SubmitEvent)
            .submitter as HTMLButtonElement | null;
        const status = submitter?.value === 'draft' ? 'draft' : 'inactive';

        transform((formData) => ({ ...formData, status }));

        put(`/admin/products/${product.id}`, {
            forceFormData: true,
            onSuccess: () => toast.success('Product updated successfully'),
            onError: (formErrors) => {
                // UpdateProductRequest returns one message per failing field —
                // show it verbatim so the toast names the actual rule that
                // failed instead of a generic "Failed to update product".
                const messages = Object.values(formErrors).filter(Boolean);

                toast.error(messages[0] ?? 'Failed to update product', {
                    description: messages.slice(1).join(' ') || undefined,
                    duration: 8000,
                });
            },
            onFinish: () => transform((formData) => formData),
        });
    };

    const existingOgImageUrl = product.seo_og_image;

    return (
        <form id="product-form" autoComplete="off" onSubmit={handleSubmit}>
            <div className="grid grid-cols-12 place-content-start gap-5 sm:gap-6">
                {/* ── Left column ─────────────────────────────────────────── */}
                <div className="col-span-12 space-y-5 lg:col-span-8 lg:space-y-6">
                    <Card
                        title="General"
                        icon={<InformationCircleIcon className="size-4" />}
                    >
                        <TextField
                            id="name"
                            label="Product Name"
                            placeholder="Enter the product name"
                            maxLength={255}
                            value={data.name}
                            onChange={(e) => {
                                clearErrors('name');
                                setData('name', e.target.value);
                            }}
                            error={errors.name}
                        />

                        <RichTextEditor
                            label="Description"
                            placeholder="Enter the product description"
                            value={data.description}
                            onChange={(value) => setData('description', value)}
                            error={errors.description}
                        />
                    </Card>

                    <Card
                        title="Specifications"
                        icon={<ClipboardDocumentListIcon className="size-4" />}
                        description="Describe the product's specifications in detail."
                    >
                        <RichTextEditor
                            value={data.specifications}
                            onChange={(value) =>
                                setData('specifications', value)
                            }
                            placeholder="e.g. Material: Stainless Steel…"
                            error={errors.specifications as string | undefined}
                        />
                    </Card>

                    <Card title="Image" icon={<PhotoIcon className="size-4" />}>
                        <ImageInput
                            id="image"
                            label="Product Image"
                            file={data.image}
                            existingUrl={product.image_url}
                            error={errors.image}
                            onChange={(file) => {
                                clearErrors('image');
                                setData('image', file);
                            }}
                        />
                    </Card>
                </div>

                {/* ── Right column ────────────────────────────────────────── */}
                <div className="col-span-12 space-y-5 lg:col-span-4 lg:space-y-6">
                    <Card
                        title="Classification"
                        icon={<FolderOpenIcon className="size-4" />}
                    >
                        <SearchableSelect
                            id="category_id"
                            label="Category"
                            data={categories.map((c: CategoryOption) => ({
                                value: String(c.id),
                                label: c.name,
                            }))}
                            value={
                                data.category_id != null
                                    ? String(data.category_id)
                                    : ''
                            }
                            onChange={handleCategoryChange}
                            placeholder="Select category"
                            error={errors.category_id}
                        />

                        <hr className="border-gray-100" />

                        <NumberField
                            id="sort_order"
                            label="Sort Order"
                            value={data.sort_order}
                            onChange={(e) => {
                                if (
                                    !isValidWholeNumberInput(
                                        e.target.value,
                                        SORT_ORDER_MAX,
                                    )
                                ) {
                                    return;
                                }

                                setData('sort_order', e.target.value);
                            }}
                            error={errors.sort_order}
                        />

                        <CheckboxField
                            id="is_featured"
                            label="Featured product"
                            checked={data.is_featured}
                            onChange={(checked) =>
                                setData('is_featured', checked)
                            }
                            error={errors.is_featured}
                        />
                    </Card>

                    <Card
                        title="SEO"
                        icon={<MagnifyingGlassIcon className="size-4" />}
                    >
                        <TextField
                            id="seo_meta_title"
                            label="Meta Title"
                            placeholder="Enter meta title"
                            maxLength={255}
                            value={data.seo_meta_title}
                            onChange={(e) =>
                                setData('seo_meta_title', e.target.value)
                            }
                            error={errors.seo_meta_title}
                        />
                        <TextareaField
                            id="seo_meta_description"
                            label="Meta Description"
                            placeholder="Enter meta description"
                            rows={3}
                            maxLength={500}
                            value={data.seo_meta_description}
                            onChange={(e) =>
                                setData('seo_meta_description', e.target.value)
                            }
                            error={errors.seo_meta_description}
                        />
                        <TagsInput
                            label="Meta Keywords"
                            placeholder="Type a keyword and press Enter"
                            value={
                                data.seo_meta_keywords
                                    ? data.seo_meta_keywords
                                          .split(',')
                                          .map((k) => k.trim())
                                          .filter(Boolean)
                                    : []
                            }
                            onChange={(keywords) => {
                                const joined = keywords.join(', ');

                                // Matches seo_meta_keywords' `max:500` rule —
                                // stop accepting new tags once the joined
                                // string would exceed it.
                                if (
                                    joined.length > SEO_META_KEYWORDS_MAX_LENGTH
                                ) {
                                    return;
                                }

                                setData('seo_meta_keywords', joined);
                            }}
                            error={errors.seo_meta_keywords}
                        />

                        <hr className="border-gray-100" />

                        <TextField
                            id="seo_og_title"
                            label="OG Title"
                            placeholder="Enter OG title"
                            maxLength={255}
                            value={data.seo_og_title}
                            onChange={(e) =>
                                setData('seo_og_title', e.target.value)
                            }
                            error={errors.seo_og_title}
                        />
                        <TextareaField
                            id="seo_og_description"
                            label="OG Description"
                            placeholder="Enter OG description"
                            rows={3}
                            maxLength={500}
                            value={data.seo_og_description}
                            onChange={(e) =>
                                setData('seo_og_description', e.target.value)
                            }
                            error={errors.seo_og_description}
                        />
                        <div className="flex flex-col">
                            <label
                                htmlFor="seo_og_image"
                                className="text-sm font-medium text-gray-700"
                            >
                                OG Image (max{' '}
                                {formatMegabytes(IMAGE_FILE_MAX_BYTES)})
                            </label>
                            <div
                                className={clsx(
                                    'mt-1.5 flex h-9.5 items-stretch overflow-hidden rounded-lg border transition-colors',
                                    ogImageError || errors.seo_og_image
                                        ? 'border-error'
                                        : 'border-gray-300 hover:border-gray-400',
                                )}
                            >
                                <label
                                    htmlFor="seo_og_image"
                                    className="flex shrink-0 cursor-pointer items-center bg-gray-100 px-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200"
                                >
                                    Choose File
                                    <input
                                        id="seo_og_image"
                                        type="file"
                                        accept="image/jpeg,image/png,image/jpg,image/gif,image/webp"
                                        className="hidden"
                                        onChange={handleOgImageChange}
                                    />
                                </label>
                                <div className="flex min-w-0 flex-1 items-center px-3">
                                    {data.seo_og_image ? (
                                        <span className="truncate text-sm text-gray-800">
                                            {data.seo_og_image.name}
                                        </span>
                                    ) : (
                                        <span className="truncate text-sm text-gray-400">
                                            No file chosen
                                        </span>
                                    )}
                                </div>
                            </div>
                            {(ogImageError || errors.seo_og_image) && (
                                <p className="mt-1 text-xs text-error">
                                    {ogImageError ?? errors.seo_og_image}
                                </p>
                            )}
                            {(ogImagePreviewUrl ?? existingOgImageUrl) && (
                                <div className="group relative mt-3 size-24 shrink-0 rounded-lg ring-primary-600 ring-offset-2 ring-offset-white transition-all hover:ring-2">
                                    <img
                                        src={
                                            (ogImagePreviewUrl ??
                                                existingOgImageUrl) as string
                                        }
                                        alt="OG preview"
                                        className="h-full w-full rounded-lg border border-gray-200 object-cover"
                                    />
                                    {data.seo_og_image && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setData('seo_og_image', null)
                                            }
                                            className="absolute -top-2 -right-2 flex size-5 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                                        >
                                            <XMarkIcon className="size-3.5" />
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </form>
    );
}
