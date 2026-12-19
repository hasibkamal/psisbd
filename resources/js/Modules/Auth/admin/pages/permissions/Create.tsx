import { Head, router } from '@inertiajs/react';
import React from 'react';

import AdminLayout from '@/Core/Layouts/AdminLayout';

import { PermissionCreateForm } from '../../components/permissions/PermissionCreateForm';
import type { GuardOption } from '../../types/permissions/permission-form';

interface Props {
    guards: GuardOption[];
}

export default function AdminPermissionsCreate({ guards }: Props) {
    return (
        <>
            <Head title="Create Permission" />
            <PermissionCreateForm
                defaultOpen
                showTrigger={false}
                guards={guards}
                onClose={() => router.visit('/admin/permissions')}
            />
        </>
    );
}

AdminPermissionsCreate.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);