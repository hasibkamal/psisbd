import { useForm } from '@inertiajs/react';
import type React from 'react';
import { toast } from 'sonner';

import { Stepper } from '@/Core/Shared/components/stepper';

import type { LocationsData, UserCreateFormData } from '@/Modules/User/admin';
import {
    findStepForErrors,
    REQUIRED_FIELDS_BY_STEP,
    useUserCreateSteps,
} from '../../composables/users/useUserCreateSteps';
import {
    AccountInfoStep,
    AddressInfoStep,
    IdentityComplianceStep,
    ProfileInfoStep,
} from './CreateSteps';

interface UserCreateFormProps {
    onSubmit?: (data: UserCreateFormData) => void;
    locations: LocationsData;
}

export function UserCreateForm({
    onSubmit,
    locations,
}: UserCreateFormProps) {
    const form = useForm<UserCreateFormData>({
        user_type: 'customer',
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
        designation: '',
        alternative_email: '',
        alternative_phone: '',
        photo: null,
        dob: '',
        blood_group: '',
        nid: '',
        passport: '',
        birth_certificate: '',
        tin: '',
        address: '',
        area: '',
        city: '',
        division: '',
        country: 'Bangladesh',
        zone: '',
        post_code: '',
    });

    const { data, processing, post, setError, clearErrors } = form;
    const {
        steps,
        currentStep,
        completedSteps,
        validateStep,
        goNext,
        goBack,
        goToStep,
        isLastStep,
    } = useUserCreateSteps(data);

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

        post('/admin/users', {
            forceFormData: true,
            onSuccess: () => {
                toast.success('User created successfully');
                onSubmit?.(data);
            },
            onError: (formErrors) => {
                const stepWithError = findStepForErrors(
                    Object.keys(formErrors),
                );

                if (stepWithError !== null) {
                    goToStep(stepWithError);
                }

                toast.error('Failed to create user');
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
                            <AccountInfoStep form={form} />
                        )}
                        {activeStep.key === 'profile' && (
                            <ProfileInfoStep form={form} />
                        )}
                        {activeStep.key === 'identity' && (
                            <IdentityComplianceStep form={form} />
                        )}
                        {activeStep.key === 'address' && (
                            <AddressInfoStep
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
                                        : 'Create User'
                                    : 'Next'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
