import { useForm } from '@inertiajs/react';
import clsx from 'clsx';
import type React from 'react';
import { useEffect, useMemo } from 'react';
import { toast } from 'sonner';

import { Button } from '@/Core/Shared/components/button';
import {
    Sheet,
    SheetContent,
    SheetFooter,
} from '@/Core/Shared/components/sheet';
import { Stepper } from '@/Core/Shared/components/stepper';

import {
    findStepForErrors,
    STEP_FIELDS,
    useSliderFormSteps,
} from '../../composables/sliders/useSliderFormSteps';
import type {
    Slider,
    SliderFormData,
    SliderStatus,
} from '../../types/sliders/slider';
import {
    FileField,
    NumberField,
    SelectField,
    TextareaField,
    TextField,
} from './fields';
import type { SelectFieldOption } from './fields';

const STATUS_OPTIONS: SelectFieldOption[] = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
];

const EMPTY_FORM_DATA: SliderFormData = {
    title: '',
    description: '',
    image: null,
    sort_order: '0',
    seo_meta_title: '',
    seo_meta_keywords: '',
    seo_meta_description: '',
    seo_canonical_url: '',
    seo_og_title: '',
    seo_og_description: '',
    seo_og_image: '',
    status: 'active',
    is_archive: false,
};

interface SliderEditFormProps {
    /** Null when no row is selected for editing. The sheet stays mounted regardless, so Radix can run its close transition instead of being yanked out of the tree mid-animation. */
    slider: Slider | null;
    /** Called whenever the sheet closes, whether cancelled or after a successful update — lets the caller clear its "currently editing" selection. */
    onClose?: () => void;
}

export function SliderEditForm({ slider, onClose }: SliderEditFormProps) {
    const open = slider !== null;

    const form = useForm<SliderFormData>(EMPTY_FORM_DATA);
    const { data, setData, put, processing, setError, clearErrors } = form;
    const {
        steps,
        currentStep,
        completedSteps,
        validateStep,
        goNext,
        goBack,
        goToStep,
        resetSteps,
        isLastStep,
    } = useSliderFormSteps(data, 0, true);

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

    const setField = <K extends keyof SliderFormData>(
        field: K,
        value: SliderFormData[K],
    ) => {
        setData(field, value as never);
        clearErrors(field);
    };

    // Re-populates the form whenever a different row is selected for editing.
    useEffect(() => {
        if (!slider) {
            return;
        }

        setData({
            title: slider.title ?? '',
            description: slider.description ?? '',
            image: null,
            sort_order: String(slider.sort_order ?? 0),
            seo_meta_title: slider.seo_meta_title ?? '',
            seo_meta_keywords: slider.seo_meta_keywords ?? '',
            seo_meta_description: slider.seo_meta_description ?? '',
            seo_canonical_url: slider.seo_canonical_url ?? '',
            seo_og_title: slider.seo_og_title ?? '',
            seo_og_description: slider.seo_og_description ?? '',
            seo_og_image: slider.seo_og_image ?? '',
            status: (slider.status as SliderStatus) ?? 'active',
            is_archive: slider.is_archive ?? false,
        });
        clearErrors();
        resetSteps();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [slider?.id]);

    const handleOpenChange = (next: boolean) => {
        if (!next) {
            onClose?.();
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!slider) {
            return;
        }

        if (!isLastStep) {
            const stepErrors = validateStep(currentStep);
            clearErrors(...STEP_FIELDS[currentStep]);

            if (Object.keys(stepErrors).length > 0) {
                setError(stepErrors);

                return;
            }

            goNext();

            return;
        }

        put(`/admin/cms/sliders/${slider.id}`, {
            forceFormData: true,
            onSuccess: () => {
                toast.success('Slider updated successfully');
                clearErrors();
                resetSteps();
                onClose?.();
            },
            onError: (formErrors) => {
                toast.error('Failed to update slider');

                const stepWithError = findStepForErrors(
                    Object.keys(formErrors),
                );

                if (stepWithError !== null) {
                    goToStep(stepWithError);
                }
            },
        });
    };

    const activeStep = steps[currentStep];
    const existingImageUrl = slider?.image ?? null;

    return (
        <Sheet open={open} onOpenChange={handleOpenChange}>
            <SheetContent
                side="right"
                className="z-70 w-full gap-0 sm:w-1/2 sm:max-w-none"
                overlayClassName="z-70 bg-black/40 backdrop-blur-md"
                closeButtonClassName="size-9 [&>svg]:size-5 hover:rounded-full hover:bg-gray-100"
                onCloseAutoFocus={(e) => e.preventDefault()}
            >
                <div className="border-b p-4">
                    <Stepper
                        steps={steps}
                        currentStep={currentStep}
                        completedSteps={completedSteps}
                        onStepClick={goToStep}
                        orientation="horizontal"
                    />
                </div>

                <form
                    id="slider-edit-form"
                    onSubmit={handleSubmit}
                    className="flex-1 overflow-y-auto p-4"
                >
                    {activeStep.key === 'general' && (
                        <div className="mt-6 space-y-4">
                            <TextField
                                id="title"
                                label="Title *"
                                value={data.title}
                                onChange={(e) =>
                                    setField('title', e.target.value)
                                }
                                placeholder="e.g. Summer Collection"
                                error={form.errors.title}
                            />

                            <FileField
                                id="image"
                                label="Image *"
                                preview={imagePreview ?? existingImageUrl}
                                error={form.errors.image}
                                onChange={(file) => setField('image', file)}
                            />

                            <TextareaField
                                id="description"
                                label="Description"
                                value={data.description}
                                onChange={(e) =>
                                    setField('description', e.target.value)
                                }
                                rows={4}
                                placeholder="Describe the slider..."
                                error={form.errors.description}
                            />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <SelectField
                                    id="status"
                                    label="Status *"
                                    data={STATUS_OPTIONS}
                                    value={data.status}
                                    onChange={(value) =>
                                        setField(
                                            'status',
                                            value as SliderStatus,
                                        )
                                    }
                                    error={form.errors.status}
                                />

                                <NumberField
                                    id="sort_order"
                                    label="Sort Order"
                                    value={data.sort_order}
                                    onChange={(e) =>
                                        setField('sort_order', e.target.value)
                                    }
                                    error={form.errors.sort_order}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center">
                                    <input
                                        id="is_archive"
                                        type="checkbox"
                                        checked={data.is_archive}
                                        onChange={(e) =>
                                            setField(
                                                'is_archive',
                                                e.target.checked,
                                            )
                                        }
                                        className="size-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                    />
                                    <label
                                        htmlFor="is_archive"
                                        className="ml-2 text-sm text-gray-800"
                                    >
                                        Archive
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeStep.key === 'seo' && (
                        <div className="mt-6 space-y-4">
                            <TextField
                                id="seo_meta_title"
                                label="Meta Title"
                                value={data.seo_meta_title}
                                onChange={(e) =>
                                    setField('seo_meta_title', e.target.value)
                                }
                                maxLength={255}
                                error={form.errors.seo_meta_title}
                            />

                            <TextField
                                id="seo_meta_keywords"
                                label="Meta Keywords"
                                value={data.seo_meta_keywords}
                                onChange={(e) =>
                                    setField(
                                        'seo_meta_keywords',
                                        e.target.value,
                                    )
                                }
                                placeholder="keyword-one, keyword-two"
                                error={form.errors.seo_meta_keywords}
                            />

                            <TextareaField
                                id="seo_meta_description"
                                label="Meta Description"
                                value={data.seo_meta_description}
                                onChange={(e) =>
                                    setField(
                                        'seo_meta_description',
                                        e.target.value,
                                    )
                                }
                                rows={3}
                                error={form.errors.seo_meta_description}
                            />

                            <TextField
                                id="seo_canonical_url"
                                label="Canonical URL"
                                value={data.seo_canonical_url}
                                onChange={(e) =>
                                    setField(
                                        'seo_canonical_url',
                                        e.target.value,
                                    )
                                }
                                placeholder="https://..."
                                error={form.errors.seo_canonical_url}
                            />

                            <TextField
                                id="seo_og_title"
                                label="OG Title"
                                value={data.seo_og_title}
                                onChange={(e) =>
                                    setField('seo_og_title', e.target.value)
                                }
                                maxLength={255}
                                error={form.errors.seo_og_title}
                            />

                            <TextareaField
                                id="seo_og_description"
                                label="OG Description"
                                value={data.seo_og_description}
                                onChange={(e) =>
                                    setField(
                                        'seo_og_description',
                                        e.target.value,
                                    )
                                }
                                rows={3}
                                error={form.errors.seo_og_description}
                            />

                            <TextField
                                id="seo_og_image"
                                label="OG Image URL"
                                value={data.seo_og_image}
                                onChange={(e) =>
                                    setField('seo_og_image', e.target.value)
                                }
                                placeholder="https://..."
                                error={form.errors.seo_og_image}
                            />
                        </div>
                    )}
                </form>

                <SheetFooter
                    className={clsx(
                        'flex-row border-t',
                        currentStep === 0 ? 'justify-end' : 'justify-between',
                    )}
                >
                    {currentStep > 0 && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={goBack}
                            className="cursor-pointer"
                        >
                            Back
                        </Button>
                    )}
                    <Button
                        type="submit"
                        form="slider-edit-form"
                        disabled={processing}
                        className="min-w-28 cursor-pointer"
                    >
                        {isLastStep
                            ? processing
                                ? 'Saving...'
                                : 'Update Slider'
                            : 'Next'}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
