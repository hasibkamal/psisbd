import { Head, router } from '@inertiajs/react';
import React from 'react';

import AdminLayout from '@/Core/Layouts/AdminLayout';

import { RoleEditForm } from '../../components/roles/RoleEditForm';
import type { Role } from '../../types/roles/role';
import type { TypeOption } from '../../types/roles/role-form';

interface Props {
    role: Role;
    types: TypeOption[];
}

export default function AdminRolesEdit({ role, types }: Props) {
    return (
        <>
            <Head title={`Edit ${role.name}`} />
            <RoleEditForm role={role} types={types} onClose={() => router.visit('/admin/roles')} />
        </>
    );
}

AdminRolesEdit.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);