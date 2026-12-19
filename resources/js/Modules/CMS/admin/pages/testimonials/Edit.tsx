import { Head, router } from '@inertiajs/react';
import React from 'react';

import AdminLayout from '@/Core/Layouts/AdminLayout';

import { TestimonialForm } from '../../components/testimonials/TestimonialForm';
import type { Testimonial } from '../../types/testimonials/testimonial';

interface AdminTestimonialsEditProps {
    testimonial: Testimonial;
}

export default function AdminTestimonialsEdit({
    testimonial,
}: AdminTestimonialsEditProps) {
    return (
        <>
            <Head title={`Edit ${testimonial.name}`} />
            <TestimonialForm
                mode="edit"
                testimonial={testimonial}
                onClose={() => router.visit('/admin/cms/testimonials')}
            />
        </>
    );
}

AdminTestimonialsEdit.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
