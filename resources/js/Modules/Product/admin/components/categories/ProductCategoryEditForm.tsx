import { useForm } from '@inertiajs/react';
import clsx from 'clsx';
import type React from 'react';
import { useEffect } from 'react';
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
    useProductCategoryEditSteps,
} from '../../composables/categories/useProductCategoryEditSteps';
import type { ProductCategory } from '../../types/categories/category';
import type {
    ProductCategoryEditFormData,
    StatusOption,
} from '../../types/categories/category-form';
import { EditGeneralInfoStep, EditSeoStep } from './EditSteps';

interface ProductCategoryEditFormProps {
    /** Null when no row is selected for editing. The modal stays mounted regardless, so Radix can run its close transition instead of being yanked out of the tree mid-animation. */
    category: ProductCategory | null;
    statuses: StatusOption[];
    /** Called whenever the sheet closes, whether cancelled or after a successful update — lets the caller clear its "currently editing" selection. */
    onClose?: () => void;
}

const EMPTY_FORM_DATA: ProductCategoryEditFormData = {
    name: '',
    image: null,
    description: '',
    is_featured: false,
    status: '',
    sort_order: '0',
    seo_meta_title: '',
    seo_meta_keywords: '',
    seo_meta_description: '',
    seo_og_title: '',
    seo_og_description: '',
    seo_og_image: null,
};

export function ProductCategoryEditForm({
    category,
    statuses,
    onClose,
}: ProductCategoryEditFormProps) {
    const open = category !== null;

    const form = useForm<ProductCategoryEditFormData>(EMPTY_FORM_DATA);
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
    } = useProductCategoryEditSteps(data);

    // Re-populates the form whenever a different row is selected for editing.
    useEffect(() => {
        if (!category) {
            return;
        }

        setData({
            name: category.name ?? '',
            image: null,
            description: category.description ?? '',
            is_featured: category.is_featured ?? false,
            status: category.status ?? statuses[0]?.value ?? '',
            sort_order: String(category.sort_order ?? 0),
            seo_meta_title: category.seo_meta_title ?? '',
            seo_meta_keywords: category.seo_meta_keywords ?? '',
            seo_meta_description: category.seo_meta_description ?? '',
            seo_og_title: category.seo_og_title ?? '',
            seo_og_description: category.seo_og_description ?? '',
            seo_og_image: null,
        });
        clearErrors();
        resetSteps();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [category?.id]);

    const handleOpenChange = (next: boolean) => {
        if (!next) {
            onClose?.();
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!category) {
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

        put(`/admin/product-categories/${category.id}`, {
            forceFormData: true,
            onSuccess: () => {
                toast.success('Category updated successfully');
                clearErrors();
                resetSteps();
                onClose?.();
            },
            onError: (formErrors) => {
                toast.error('Failed to update category');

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
    const existingImageUrl = category?.image
        ? `/storage/${category.image}`
        : null;
    const existingOgImageUrl = category?.seo_og_image
        ? `/storage/${category.seo_og_image}`
        : null;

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
                    id="product-category-edit-form"
                    onSubmit={handleSubmit}
                    className="flex-1 overflow-y-auto p-4"
                >
                    {activeStep.key === 'general' && (
                        <EditGeneralInfoStep
                            form={form}
                            statuses={statuses}
                            existingImageUrl={existingImageUrl}
                        />
                    )}
                    {activeStep.key === 'seo' && (
                        <EditSeoStep
                            form={form}
                            existingOgImageUrl={existingOgImageUrl}
                        />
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
                        >
                            Back
                        </Button>
                    )}
                    <Button
                        type="submit"
                        form="product-category-edit-form"
                        disabled={processing}
                        className="min-w-28"
                    >
                        {isLastStep
                            ? processing
                                ? 'Saving...'
                                : 'Update Category'
                            : 'Next'}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
