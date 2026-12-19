import { PlusIcon } from '@heroicons/react/24/outline';
import { useForm } from '@inertiajs/react';
import clsx from 'clsx';
import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';

import { Button as AdminButton } from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import { Button } from '@/Core/Shared/components/button';
import {
    Sheet,
    SheetContent,
    SheetFooter,
    SheetTrigger,
} from '@/Core/Shared/components/sheet';
import { Stepper } from '@/Core/Shared/components/stepper';

import {
    findStepForErrors,
    STEP_FIELDS,
    useSliderFormSteps,
} from '../../composables/sliders/useSliderFormSteps';
import type { SliderFormData, SliderStatus } from '../../types/sliders/slider';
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

interface SliderCreateFormProps {
    /** Opens the sheet immediately on mount, for routes dedicated to creating a slider (e.g. /admin/cms/sliders/create) rather than a listing page with a trigger button. */
    defaultOpen?: boolean;
    /** Hides the "Create Slider" trigger button, for callers that control opening via `defaultOpen` instead. */
    showTrigger?: boolean;
    /** Called whenever the sheet closes, whether cancelled or after a successful create — lets a dedicated create route navigate back to the listing. */
    onClose?: () => void;
}

export function SliderCreateForm({
    defaultOpen = false,
    showTrigger = true,
    onClose,
}: SliderCreateFormProps) {
    const [open, setOpen] = useState(defaultOpen);
    const { can } = usePermission();

    const form = useForm<SliderFormData>(EMPTY_FORM_DATA);
    const { data, setData, post, processing, setError, clearErrors, reset } =
        form;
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
    } = useSliderFormSteps(data);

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

    const handleOpenChange = (next: boolean) => {
        setOpen(next);

        if (next) {
            // Reset before the open transition plays, not after closing, so the sheet
            // never visibly flashes back to blank defaults while it's still sliding out.
            reset();
            clearErrors();
            resetSteps();
        } else {
            onClose?.();
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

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

        post('/admin/cms/sliders', {
            forceFormData: true,
            onSuccess: () => {
                toast.success('Slider created successfully');
                reset();
                clearErrors();
                resetSteps();
                handleOpenChange(false);
            },
            onError: (formErrors) => {
                toast.error('Failed to create slider');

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

    return (
        <Sheet open={open} onOpenChange={handleOpenChange}>
            {showTrigger && can('cms.slider.create') && (
                <SheetTrigger asChild>
                    <AdminButton
                        className="h-8 space-x-1.5 rounded-md px-3 text-xs"
                        color="primary"
                    >
                        <PlusIcon className="size-4" />
                        <span>Create Slider</span>
                    </AdminButton>
                </SheetTrigger>
            )}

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
                    id="slider-create-form"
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
                                preview={imagePreview}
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
                        form="slider-create-form"
                        disabled={processing}
                        className="min-w-28 cursor-pointer"
                    >
                        {isLastStep
                            ? processing
                                ? 'Saving...'
                                : 'Create Slider'
                            : 'Next'}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
