import type { InertiaFormProps } from '@inertiajs/react';
import { useEffect, useMemo } from 'react';

import type { ProductCategoryEditFormData, StatusOption } from '../../types/categories/category-form';
import {
    FileField,
    NumberField,
    SelectField,
    TextareaField,
    TextField,
} from './fields';

const FEATURED_OPTIONS = [
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' },
];

interface StepProps {
    form: InertiaFormProps<ProductCategoryEditFormData>;
}

interface EditGeneralInfoStepProps extends StepProps {
    statuses: StatusOption[];
    existingImageUrl: string | null;
}

/** Updates the field and clears its error in the same tick, so a "required" message goes away as soon as the user starts fixing it instead of waiting for the next Next/Submit click. */
function fieldSetter(form: InertiaFormProps<ProductCategoryEditFormData>) {
    return <K extends keyof ProductCategoryEditFormData>(field: K, value: ProductCategoryEditFormData[K]) => {
        form.setData(field, value as never);
        form.clearErrors(field);
    };
}

export function EditGeneralInfoStep({ form, statuses, existingImageUrl }: EditGeneralInfoStepProps) {
    const { data, errors } = form;
    const setField = fieldSetter(form);

    const imagePreview = useMemo(
        () => (data.image ? URL.createObjectURL(data.image) : null),
        [data.image],
    );

    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    return (
        <div className="mt-6 space-y-4">
            <TextField
                id="name"
                label="Name *"
                value={data.name}
                onChange={(e) => setField('name', e.target.value)}
                placeholder="e.g. Electronics"
                error={errors.name}
            />

            <FileField
                id="image"
                label="Image *"
                preview={imagePreview ?? existingImageUrl}
                error={errors.image}
                onChange={(file) => setField('image', file)}
            />

            <TextareaField
                id="description"
                label="Description *"
                value={data.description}
                onChange={(e) => setField('description', e.target.value)}
                rows={4}
                placeholder="Describe the category..."
                error={errors.description}
            />

            <div className="grid gap-4 sm:grid-cols-3">
                <SelectField
                    id="status"
                    label="Status *"
                    data={statuses}
                    value={data.status}
                    onChange={(value) => setField('status', value)}
                    error={errors.status}
                />

                <SelectField
                    id="is_featured"
                    label="Featured"
                    data={FEATURED_OPTIONS}
                    value={data.is_featured ? 'yes' : 'no'}
                    onChange={(value) => setField('is_featured', value === 'yes')}
                    placeholder="Select option"
                    error={errors.is_featured}
                />

                <NumberField
                    id="sort_order"
                    label="Sort Order"
                    value={data.sort_order}
                    onChange={(e) => setField('sort_order', e.target.value)}
                    error={errors.sort_order}
                />
            </div>
        </div>
    );
}

interface EditSeoStepProps extends StepProps {
    existingOgImageUrl: string | null;
}

export function EditSeoStep({ form, existingOgImageUrl }: EditSeoStepProps) {
    const { data, errors } = form;
    const setField = fieldSetter(form);

    const ogImagePreview = useMemo(
        () => (data.seo_og_image ? URL.createObjectURL(data.seo_og_image) : null),
        [data.seo_og_image],
    );

    useEffect(() => {
        return () => {
            if (ogImagePreview) {
                URL.revokeObjectURL(ogImagePreview);
            }
        };
    }, [ogImagePreview]);

    return (
        <div className="mt-6 space-y-4">
            <TextField
                id="seo_meta_title"
                label="Meta Title"
                value={data.seo_meta_title}
                onChange={(e) => setField('seo_meta_title', e.target.value)}
                maxLength={255}
                error={errors.seo_meta_title}
            />

            <TextField
                id="seo_meta_keywords"
                label="Meta Keywords"
                value={data.seo_meta_keywords}
                onChange={(e) => setField('seo_meta_keywords', e.target.value)}
                placeholder="keyword-one, keyword-two"
                error={errors.seo_meta_keywords}
            />

            <TextareaField
                id="seo_meta_description"
                label="Meta Description"
                value={data.seo_meta_description}
                onChange={(e) => setField('seo_meta_description', e.target.value)}
                rows={3}
                error={errors.seo_meta_description}
            />

            <TextField
                id="seo_og_title"
                label="OG Title"
                value={data.seo_og_title}
                onChange={(e) => setField('seo_og_title', e.target.value)}
                maxLength={255}
                error={errors.seo_og_title}
            />

            <TextareaField
                id="seo_og_description"
                label="OG Description"
                value={data.seo_og_description}
                onChange={(e) => setField('seo_og_description', e.target.value)}
                rows={3}
                error={errors.seo_og_description}
            />

            <FileField
                id="seo_og_image"
                label="OG Image"
                preview={ogImagePreview ?? existingOgImageUrl}
                error={errors.seo_og_image}
                onChange={(file) => setField('seo_og_image', file)}
            />
        </div>
    );
}
