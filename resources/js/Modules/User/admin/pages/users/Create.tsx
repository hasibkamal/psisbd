import { Head, router } from '@inertiajs/react';
import React from 'react';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import { UserCreateForm } from '@/Modules/User';
import type { LocationsData } from '@/Modules/User/admin/types/users/user-form';

interface AdminUsersCreateProps {
    locations: LocationsData;
}

export default function AdminUsersCreate({ locations }: AdminUsersCreateProps) {
    const handleSubmit = () => {
        router.visit('/admin/users');
    };

    return (
        <>
            <Head title="Create User Profile" />

            <div className="transition-content w-full pb-5">
                <div className="flex h-full w-full flex-col">
                    <div className="transition-content flex items-center justify-between space-x-4 px-(--margin-x) pt-4">
                        <div className="min-w-0">
                            <h1 className="truncate text-xl font-medium tracking-wide text-gray-800">
                                Create New User
                            </h1>
                        </div>
                    </div>

                    <div className="transition-content flex grow flex-col px-(--margin-x) pt-3">
                        <UserCreateForm
                            onSubmit={handleSubmit}
                            locations={locations}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

AdminUsersCreate.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
