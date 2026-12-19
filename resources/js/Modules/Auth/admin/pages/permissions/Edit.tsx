import { Head, router } from '@inertiajs/react';
import React from 'react';

import AdminLayout from '@/Core/Layouts/AdminLayout';

import { PermissionEditForm } from '../../components/permissions/PermissionEditForm';
import type { Permission } from '../../types/permissions/permission';
import type { GuardOption } from '../../types/permissions/permission-form';

interface Props {
    permission: Permission;
    guards: GuardOption[];
}

export default function AdminPermissionsEdit({ permission, guards }: Props) {
    return (
        <>
            <Head title={`Edit ${permission.name}`} />
            <PermissionEditForm
                permission={permission}
                guards={guards}
                onClose={() => router.visit('/admin/permissions')}
            />
        </>
    );
}

AdminPermissionsEdit.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);