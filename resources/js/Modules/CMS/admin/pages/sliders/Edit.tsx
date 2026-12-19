import { Head, router } from '@inertiajs/react';
import React from 'react';

import AdminLayout from '@/Core/Layouts/AdminLayout';

import { SliderEditForm } from '../../components/sliders/SliderEditForm';
import type { Slider } from '../../types/sliders/slider';

interface AdminSlidersEditProps {
    slider: Slider;
}

export default function AdminSlidersEdit({ slider }: AdminSlidersEditProps) {
    return (
        <>
            <Head title={`Edit ${slider.title}`} />
            <SliderEditForm
                slider={slider}
                onClose={() => router.visit('/admin/cms/sliders')}
            />
        </>
    );
}

AdminSlidersEdit.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
