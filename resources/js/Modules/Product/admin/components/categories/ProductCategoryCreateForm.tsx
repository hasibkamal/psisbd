import { PlusIcon } from '@heroicons/react/24/outline';
import { useForm } from '@inertiajs/react';
import clsx from 'clsx';
import type React from 'react';
import { useState } from 'react';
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
    useProductCategoryCreateSteps,
} from '../../composables/categories/useProductCategoryCreateSteps';
import type {
    ProductCategoryCreateFormData,
    StatusOption,
} from '../../types/categories/category-form';
import { GeneralInfoStep, SeoStep } from './CreateSteps';

interface ProductCategoryCreateFormProps {
    /** Opens the sheet immediately on mount, for routes dedicated to creating a category (e.g. /admin/product-categories/create) rather than a listing page with a trigger button. */
    defaultOpen?: boolean;
    /** Hides the "Create Category" trigger button, for callers that control opening via `defaultOpen` instead. */
    showTrigger?: boolean;
    /** Called whenever the sheet closes, whether cancelled or after a successful create — lets a dedicated create route navigate back to the listing. */
    onClose?: () => void;
    statuses: StatusOption[];
}

export function ProductCategoryCreateForm({
    defaultOpen = false,
    showTrigger = true,
    onClose,
    statuses,
}: ProductCategoryCreateFormProps) {
    const [open, setOpen] = useState(defaultOpen);
    const { can } = usePermission();

    const form = useForm<ProductCategoryCreateFormData>({
        name: '',
        image: null,
        description: '',
        is_featured: true,
        status: statuses[0]?.value ?? '',
        sort_order: '0',
        seo_meta_title: '',
        seo_meta_keywords: '',
        seo_meta_description: '',
        seo_og_title: '',
        seo_og_description: '',
        seo_og_image: null,
    });
    const { data, post, processing, setError, clearErrors, reset } = form;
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
    } = useProductCategoryCreateSteps(data);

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

        post('/admin/product-categories', {
            forceFormData: true,
            onSuccess: () => {
                toast.success('Category created successfully');
                reset();
                clearErrors();
                resetSteps();
                handleOpenChange(false);
            },
            onError: (formErrors) => {
                toast.error('Failed to create category');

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
            {showTrigger && can('product.category.create') && (
                <SheetTrigger asChild>
                    <AdminButton
                        className="h-8 space-x-1.5 rounded-md px-3 text-xs"
                        color="primary"
                    >
                        <PlusIcon className="size-4" />
                        <span>Create Category</span>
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
                    id="product-category-create-form"
                    onSubmit={handleSubmit}
                    className="flex-1 overflow-y-auto p-4"
                >
                    {activeStep.key === 'general' && (
                        <GeneralInfoStep form={form} statuses={statuses} />
                    )}
                    {activeStep.key === 'seo' && <SeoStep form={form} />}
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
                        form="product-category-create-form"
                        disabled={processing}
                        className="min-w-28"
                    >
                        {isLastStep
                            ? processing
                                ? 'Saving...'
                                : 'Create Category'
                            : 'Next'}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
