import {
    InformationCircleIcon,
    MagnifyingGlassIcon,
    PhotoIcon,
} from '@heroicons/react/24/outline';
import { useForm } from '@inertiajs/react';
import type React from 'react';
import { toast } from 'sonner';

import { RichTextEditor } from '@/Core/Admin/components/RichTextEditor';
import { TagsInput } from '@/Core/Admin/components/TagsInput';
import { isValidWholeNumberInput } from '@/Core/Admin/utils/misc';

import { SORT_ORDER_MAX } from '../../composables/products/validationLimits';
import type {
    Consultation,
    ConsultationFormInput,
} from '../../types/consultations/consultation';
import { Card } from '../products/Card';
import {
    CheckboxField,
    NumberField,
    TextareaField,
    TextField,
} from '../products/fields';
import { ImageInput } from '../products/ImageInput';

const SEO_META_KEYWORDS_MAX_LENGTH = 500;

interface ConsultationFormProps {
    /** The consultation being edited; omit to create a new one. */
    consultation?: Consultation;
}

/** Create/edit form for a consultation. Submitted by the page header's "Save Draft" / "Save" buttons via `form="consultation-form"`. */
export function ConsultationForm({ consultation }: ConsultationFormProps) {
    const isEditing = consultation !== undefined;

    const { data, setData, post, put, errors, transform, clearErrors } =
        useForm<ConsultationFormInput>({
            name: consultation?.name ?? '',
            description: consultation?.description ?? '',
            image: null,
            sort_order: consultation?.sort_order?.toString() ?? '',
            is_featured: consultation?.is_featured ?? false,
            status: consultation?.status ?? 'draft',
            seo_meta_title: consultation?.seo_meta_title ?? '',
            seo_meta_keywords: consultation?.seo_meta_keywords ?? '',
            seo_meta_description: consultation?.seo_meta_description ?? '',
            seo_og_title: consultation?.seo_og_title ?? '',
            seo_og_description: consultation?.seo_og_description ?? '',
            seo_og_image: null,
        });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const submitter = (e.nativeEvent as SubmitEvent)
            .submitter as HTMLButtonElement | null;
        const status = submitter?.value === 'draft' ? 'draft' : 'inactive';

        transform((formData) => ({ ...formData, status }));

        const action = isEditing ? 'updated' : 'created';
        const options = {
            forceFormData: true,
            onSuccess: () =>
                toast.success(`Consultation ${action} successfully`),
            onError: (formErrors: Record<string, string>) => {
                const messages = Object.values(formErrors).filter(Boolean);

                toast.error(
                    messages[0] ??
                        `Failed to ${isEditing ? 'update' : 'create'} consultation`,
                    {
                        description: messages.slice(1).join(' ') || undefined,
                        duration: 8000,
                    },
                );
            },
            onFinish: () => transform((formData) => formData),
        };

        if (isEditing) {
            put(`/admin/consultations/${consultation.id}`, options);
        } else {
            post('/admin/consultations', options);
        }
    };

    return (
        <form id="consultation-form" autoComplete="off" onSubmit={handleSubmit}>
            <div className="grid grid-cols-12 place-content-start gap-5 sm:gap-6">
                {/* ── Left column ─────────────────────────────────────────── */}
                <div className="col-span-12 space-y-5 lg:col-span-8 lg:space-y-6">
                    <Card
                        title="General"
                        icon={<InformationCircleIcon className="size-4" />}
                    >
                        <TextField
                            id="name"
                            label="Consultation Name"
                            placeholder="Enter the consultation name"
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
                            placeholder="Describe what the consultation covers"
                            value={data.description}
                            onChange={(value) => {
                                clearErrors('description');
                                setData('description', value);
                            }}
                            error={errors.description}
                        />

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

                                    clearErrors('sort_order');
                                    setData('sort_order', e.target.value);
                                }}
                                error={errors.sort_order}
                            />

                            {/* No top label, so line the checkbox up with the inputs beside it. */}
                            <div className="flex sm:items-end sm:pb-2.5">
                                <CheckboxField
                                    id="is_featured"
                                    label="Featured consultation"
                                    checked={data.is_featured}
                                    onChange={(checked) => {
                                        clearErrors('is_featured');
                                        setData('is_featured', checked);
                                    }}
                                    error={errors.is_featured}
                                />
                            </div>
                        </div>
                    </Card>

                    <Card title="Image" icon={<PhotoIcon className="size-4" />}>
                        <ImageInput
                            id="image"
                            label="Image"
                            file={data.image}
                            existingUrl={consultation?.image_url}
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
                        title="SEO"
                        icon={<MagnifyingGlassIcon className="size-4" />}
                    >
                        <TextField
                            id="seo_meta_title"
                            label="Meta Title"
                            placeholder="Enter meta title"
                            maxLength={255}
                            value={data.seo_meta_title}
                            onChange={(e) => {
                                clearErrors('seo_meta_title');
                                setData('seo_meta_title', e.target.value);
                            }}
                            error={errors.seo_meta_title}
                        />
                        <TextareaField
                            id="seo_meta_description"
                            label="Meta Description"
                            placeholder="Enter meta description"
                            rows={3}
                            maxLength={500}
                            value={data.seo_meta_description}
                            onChange={(e) => {
                                clearErrors('seo_meta_description');
                                setData('seo_meta_description', e.target.value);
                            }}
                            error={errors.seo_meta_description}
                        />
                        <TagsInput
                            label="Meta Keywords"
                            placeholder="Type a keyword and press Enter"
                            value={
                                data.seo_meta_keywords
                                    ? data.seo_meta_keywords
                                          .split(',')
                                          .map((keyword) => keyword.trim())
                                          .filter(Boolean)
                                    : []
                            }
                            onChange={(keywords) => {
                                clearErrors('seo_meta_keywords');
                                const joined = keywords.join(', ');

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
                            onChange={(e) => {
                                clearErrors('seo_og_title');
                                setData('seo_og_title', e.target.value);
                            }}
                            error={errors.seo_og_title}
                        />
                        <TextareaField
                            id="seo_og_description"
                            label="OG Description"
                            placeholder="Enter OG description"
                            rows={3}
                            maxLength={500}
                            value={data.seo_og_description}
                            onChange={(e) => {
                                clearErrors('seo_og_description');
                                setData('seo_og_description', e.target.value);
                            }}
                            error={errors.seo_og_description}
                        />
                        <ImageInput
                            id="seo_og_image"
                            label="OG Image"
                            file={data.seo_og_image}
                            existingUrl={
                                consultation?.seo_og_image
                                    ? `/storage/${consultation.seo_og_image}`
                                    : null
                            }
                            error={errors.seo_og_image}
                            onChange={(file) => {
                                clearErrors('seo_og_image');
                                setData('seo_og_image', file);
                            }}
                        />
                    </Card>
                </div>
            </div>
        </form>
    );
}
