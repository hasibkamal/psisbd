import { Head, router } from '@inertiajs/react';
import React from 'react';

import AdminLayout from '@/Core/Layouts/AdminLayout';

import { TestimonialForm } from '../../components/testimonials/TestimonialForm';

export default function AdminTestimonialsCreate() {
    return (
        <>
            <Head title="Create Testimonial" />
            <TestimonialForm
                mode="create"
                defaultOpen
                showTrigger={false}
                onClose={() => router.visit('/admin/cms/testimonials')}
            />
        </>
    );
}

AdminTestimonialsCreate.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
