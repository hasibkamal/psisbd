import type React from 'react';
import { toast } from 'sonner';

import { Stepper } from '@/Core/Shared/components/stepper';

import type { LocationsData, UserEditFormData } from '@/Modules/User/admin';
import type { UserProfile } from '@/Modules/User/admin';
import {
    findStepForErrors,
    REQUIRED_FIELDS_BY_STEP,
    useUserEditForm,
    useUserEditSteps,
} from '../../composables/users/useUserEditForm';
import {
    EditAccountInfoStep,
    EditAddressInfoStep,
    EditIdentityComplianceStep,
    EditProfileInfoStep,
} from './EditSteps';

interface UserEditFormProps {
    user: UserProfile;
    onSubmit?: (data: UserEditFormData) => void;
    initialStep?: number;
    locations: LocationsData;
}

export function UserEditForm({
    user,
    onSubmit,
    initialStep = 0,
    locations,
}: UserEditFormProps) {
    const { form, handleTypeChange } = useUserEditForm(user);
    const { data, processing, put, setError, clearErrors } = form;
    const {
        steps,
        currentStep,
        completedSteps,
        validateStep,
        goNext,
        goBack,
        goToStep,
        isLastStep,
    } = useUserEditSteps(data, initialStep);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!isLastStep) {
            const stepErrors = validateStep(currentStep);
            clearErrors(...REQUIRED_FIELDS_BY_STEP[currentStep]);

            if (Object.keys(stepErrors).length > 0) {
                setError(stepErrors);

                return;
            }

            goNext();

            return;
        }

        put(`/admin/users/${user.id}`, {
            forceFormData: true,
            onSuccess: () => {
                toast.success('User updated successfully');
                onSubmit?.(data);
            },
            onError: (formErrors) => {
                const stepWithError = findStepForErrors(
                    Object.keys(formErrors),
                );

                if (stepWithError !== null) {
                    goToStep(stepWithError);
                }

                toast.error('Failed to update user');
            },
        });
    };

    const activeStep = steps[currentStep];

    return (
        <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-12 gap-4 sm:gap-5 lg:gap-6">
                <div className="col-span-12 sm:order-last sm:col-span-4 lg:col-span-3">
                    <div className="sm:sticky sm:top-24">
                        <Stepper
                            steps={steps}
                            currentStep={currentStep}
                            completedSteps={completedSteps}
                            onStepClick={goToStep}
                        />
                    </div>
                </div>

                <div className="col-span-12 sm:col-span-8 lg:col-span-9">
                    <div className="h-full rounded-lg border border-gray-200 p-4 sm:p-5">
                        <h5 className="text-lg font-medium text-gray-800">
                            {activeStep.label}
                        </h5>
                        <p className="text-sm text-gray-500">
                            {activeStep.description}
                        </p>

                        {activeStep.key === 'account' && (
                            <EditAccountInfoStep
                                form={form}
                                onTypeChange={handleTypeChange}
                            />
                        )}
                        {activeStep.key === 'profile' && (
                            <EditProfileInfoStep
                                form={form}
                                existingPhotoUrl={user.photo}
                            />
                        )}
                        {activeStep.key === 'identity' && (
                            <EditIdentityComplianceStep form={form} />
                        )}
                        {activeStep.key === 'address' && (
                            <EditAddressInfoStep
                                form={form}
                                locations={locations}
                            />
                        )}

                        <div className="mt-8 flex justify-between space-x-3">
                            <button
                                type="button"
                                className="inline-flex min-w-28 cursor-pointer items-center justify-center rounded-lg border border-gray-300 px-5 py-2 text-center font-medium text-gray-800 transition-all duration-200 hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-70"
                                onClick={goBack}
                                disabled={currentStep === 0}
                            >
                                Back
                            </button>
                            <button
                                type="submit"
                                className="inline-flex min-w-28 cursor-pointer items-center justify-center rounded-lg bg-primary-600 px-5 py-2 text-center font-medium text-white transition-all duration-200 hover:bg-primary-700 disabled:pointer-events-none disabled:opacity-70"
                                disabled={processing}
                            >
                                {isLastStep
                                    ? processing
                                        ? 'Saving...'
                                        : 'Update User'
                                    : 'Next'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
