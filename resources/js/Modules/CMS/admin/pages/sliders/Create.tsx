import { Head, router } from '@inertiajs/react';
import React from 'react';

import AdminLayout from '@/Core/Layouts/AdminLayout';

import { SliderCreateForm } from '../../components/sliders/SliderCreateForm';

export default function AdminSlidersCreate() {
    return (
        <>
            <Head title="Create Slider" />
            <SliderCreateForm
                defaultOpen
                showTrigger={false}
                onClose={() => router.visit('/admin/cms/sliders')}
            />
        </>
    );
}

AdminSlidersCreate.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
