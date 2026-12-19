import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';
import { Head } from '@inertiajs/react';
import React from 'react';

import AdminLayout from '@/Core/Layouts/AdminLayout';

import { ConsultationForm } from '../../components/consultations/ConsultationForm';
import type { Consultation } from '../../types/consultations/consultation';

export default function AdminConsultationsEdit({
    consultation,
}: {
    consultation: Consultation;
}) {
    return (
        <>
            <Head title={`Edit ${consultation.name}`} />

            <div className="transition-content w-full pb-5">
                <div className="flex h-full w-full flex-col">
                    <div className="transition-content flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-(--margin-x) py-4 lg:pt-6 lg:pb-5">
                        <div className="flex min-w-0 items-center gap-1.5">
                            <ChatBubbleLeftRightIcon className="size-6 text-gray-700" />
                            <h1 className="truncate text-xl font-medium tracking-wide text-gray-800">
                                Edit Consultation
                            </h1>
                        </div>

                        <div className="flex shrink-0 gap-2">
                            <button
                                type="submit"
                                form="consultation-form"
                                name="intent"
                                value="draft"
                                className="inline-flex min-w-28 cursor-pointer items-center justify-center rounded-lg border border-gray-300 px-5 py-2 text-center font-medium text-gray-800 transition-all duration-200 hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-70"
                            >
                                Save Draft
                            </button>
                            <button
                                type="submit"
                                form="consultation-form"
                                name="intent"
                                value="publish"
                                className="inline-flex min-w-28 cursor-pointer items-center justify-center rounded-lg bg-primary-600 px-5 py-2 text-center font-medium text-white transition-all duration-200 hover:bg-primary-700 disabled:pointer-events-none disabled:opacity-70"
                            >
                                Update Consultation
                            </button>
                        </div>
                    </div>

                    <div className="transition-content flex grow flex-col px-(--margin-x) pt-3">
                        <ConsultationForm consultation={consultation} />
                    </div>
                </div>
            </div>
        </>
    );
}

AdminConsultationsEdit.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
