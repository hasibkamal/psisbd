import { Head, router } from '@inertiajs/react';
import React from 'react';

import AdminLayout from '@/Core/Layouts/AdminLayout';

import { RoleCreateForm } from '../../components/roles/RoleCreateForm';
import type { TypeOption } from '../../types/roles/role-form';

interface Props {
    types: TypeOption[];
}

export default function AdminRolesCreate({ types }: Props) {
    return (
        <>
            <Head title="Create Role" />
            <RoleCreateForm
                defaultOpen
                showTrigger={false}
                types={types}
                onClose={() => router.visit('/admin/roles')}
            />
        </>
    );
}

AdminRolesCreate.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);