import { Head, router } from '@inertiajs/react';
import React from 'react';

import AdminLayout from '@/Core/Layouts/AdminLayout';

import { UserRoleEditForm } from '../../components/user-roles/UserRoleEditForm';
import type { Role, UserWithRoles } from '../../types/user-roles/user';

interface Props {
    user: UserWithRoles;
    roles: Role[];
}

export default function AdminUserRolesEdit({ user, roles }: Props) {
    return (
        <>
            <Head title={`Assign Roles - ${user.name}`} />
            <UserRoleEditForm user={user} roles={roles} onClose={() => router.visit('/admin/user-roles')} />
        </>
    );
}

AdminUserRolesEdit.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);