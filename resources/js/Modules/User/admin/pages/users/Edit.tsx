import { Head, router, usePage } from '@inertiajs/react';
import React from 'react';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import { UserEditForm } from '@/Modules/User';
import type { UserProfile } from '@/Modules/User/admin';
import { findStepIndexByKey } from '@/Modules/User/admin/composables/users/useUserEditForm';
import type { LocationsData } from '@/Modules/User/admin/types/users/user-form';

interface AdminUsersEditProps {
    user: UserProfile;
    locations: LocationsData;
}

export default function AdminUsersEdit({
    user,
    locations,
}: AdminUsersEditProps) {
    const { url } = usePage();
    // Lets the Show page deep-link into a specific section, e.g. .../edit?step=identity
    const stepKey = new URL(url, 'http://localhost').searchParams.get('step');
    const initialStep = findStepIndexByKey(stepKey);
    const handleSubmit = () => {
        router.visit('/admin/users');
    };

    return (
        <>
            <Head title={`Edit User Profile`} />
            <div className="transition-content w-full pb-5">
                <div className="flex h-full w-full flex-col">
                    <div className="transition-content flex items-center justify-between space-x-4 px-(--margin-x) pt-4">
                        <div className="min-w-0">
                            <h1 className="truncate text-xl font-medium tracking-wide text-gray-800">
                                Edit User
                            </h1>
                        </div>
                    </div>

                    <div className="transition-content flex grow flex-col px-(--margin-x) pt-3">
                        <UserEditForm
                            user={user}
                            onSubmit={handleSubmit}
                            initialStep={initialStep}
                            locations={locations}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

AdminUsersEdit.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
