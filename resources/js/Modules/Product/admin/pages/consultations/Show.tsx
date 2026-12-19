import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { ConfirmModal } from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import { Button } from '@/Core/Shared/components/button';

import { ConsultationDetail } from '../../components/consultations/ConsultationDetail';
import type { Consultation } from '../../types/consultations/consultation';

interface AdminConsultationsShowProps {
    consultation: Consultation;
}

/** Statuses a consultation can be published from. */
const PUBLISHABLE_STATUSES = new Set(['submitted', 'inactive']);

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminConsultationsShow({
    consultation,
}: AdminConsultationsShowProps) {
    const status = consultation.status;
    const canPublish = PUBLISHABLE_STATUSES.has(status);
    const { can } = usePermission();
    const editLink = `/admin/consultations/${consultation.id}/edit`;

    const [publishModalOpen, setPublishModalOpen] = useState(false);
    const [publishLoading, setPublishLoading] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const handlePublishConfirm = () => {
        setPublishLoading(true);
        router.post(
            `/admin/consultations/${consultation.id}/publish`,
            {},
            {
                onSuccess: () => toast.success('Consultation published'),
                onError: () => toast.error('Failed to publish consultation'),
                onFinish: () => {
                    setPublishLoading(false);
                    setPublishModalOpen(false);
                },
            },
        );
    };

    const handleDeleteConfirm = () => {
        setDeleteLoading(true);
        router.delete(`/admin/consultations/${consultation.id}`, {
            onSuccess: () => toast.success('Consultation deleted'),
            onError: () => {
                toast.error('Failed to delete consultation');
                setDeleteLoading(false);
                setDeleteModalOpen(false);
            },
            onFinish: () => {
                setDeleteLoading(false);
                setDeleteModalOpen(false);
            },
        });
    };

    return (
        <>
            <Head title={consultation.name} />

            <div className="transition-content w-full pb-10">
                {/* ── Action bar ─────────────────────────────────────────── */}
                <div className="transition-content flex flex-wrap items-center justify-between gap-3 px-(--margin-x) pt-4">
                    <Button
                        variant="ghost"
                        onClick={() => router.visit('/admin/consultations')}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Consultations
                    </Button>

                    <div className="flex flex-wrap items-center gap-2">
                        {canPublish && can('product.consultation.publish') && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setPublishModalOpen(true)}
                                className="text-gray-600"
                            >
                                Publish
                            </Button>
                        )}
                        {can('product.consultation.edit') && (
                            <Link href={editLink}>
                                <Button
                                    size="sm"
                                    className="flex cursor-pointer items-center gap-1.5 bg-primary-600 text-white hover:bg-primary-700"
                                >
                                    <Edit className="h-3.5 w-3.5" />
                                    Edit Consultation
                                </Button>
                            </Link>
                        )}
                        {can('product.consultation.delete') && (
                            <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => setDeleteModalOpen(true)}
                                className="flex items-center gap-1.5"
                            >
                                <Trash2 className="h-3.5 w-3.5" />
                                Delete
                            </Button>
                        )}
                    </div>
                </div>

                <div className="transition-content px-(--margin-x) pt-5">
                    <ConsultationDetail consultation={consultation} />
                </div>
            </div>

            <ConfirmModal
                show={publishModalOpen}
                onClose={() => setPublishModalOpen(false)}
                onOk={handlePublishConfirm}
                confirmLoading={publishLoading}
                confirmLabel="Publish"
                confirmingLabel="Publishing..."
                confirmColor="primary"
                messages={{
                    pending: {
                        title: 'Publish Consultation',
                        description: `Are you sure you want to publish "${consultation.name}"? It will become visible to customers.`,
                    },
                }}
            />

            <ConfirmModal
                show={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onOk={handleDeleteConfirm}
                confirmLoading={deleteLoading}
                messages={{
                    pending: {
                        title: 'Delete Consultation',
                        description: `Are you sure you want to delete "${consultation.name}"? This action cannot be undone.`,
                    },
                }}
            />
        </>
    );
}

AdminConsultationsShow.layout = (page: React.ReactNode): React.ReactNode => (
    <AdminLayout>{page}</AdminLayout>
);
