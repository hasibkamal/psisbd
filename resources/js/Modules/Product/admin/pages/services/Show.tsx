import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { ConfirmModal } from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import { Button } from '@/Core/Shared/components/button';

import { ServiceDetail } from '../../components/services/ServiceDetail';
import type { Service } from '../../types/services/service';

interface AdminServicesShowProps {
    service: Service;
}

/** Statuses a service can be published from. */
const PUBLISHABLE_STATUSES = new Set(['submitted', 'inactive']);

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminServicesShow({ service }: AdminServicesShowProps) {
    const status = service.status;
    const canPublish = PUBLISHABLE_STATUSES.has(status);
    const { can } = usePermission();
    const editLink = `/admin/services/${service.id}/edit`;

    const [publishModalOpen, setPublishModalOpen] = useState(false);
    const [publishLoading, setPublishLoading] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const handlePublishConfirm = () => {
        setPublishLoading(true);
        router.post(
            `/admin/services/${service.id}/publish`,
            {},
            {
                onSuccess: () => toast.success('Service published'),
                onError: () => toast.error('Failed to publish service'),
                onFinish: () => {
                    setPublishLoading(false);
                    setPublishModalOpen(false);
                },
            },
        );
    };

    const handleDeleteConfirm = () => {
        setDeleteLoading(true);
        router.delete(`/admin/services/${service.id}`, {
            onSuccess: () => toast.success('Service deleted'),
            onError: () => {
                toast.error('Failed to delete service');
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
            <Head title={service.name} />

            <div className="transition-content w-full pb-10">
                {/* ── Action bar ─────────────────────────────────────────── */}
                <div className="transition-content flex flex-wrap items-center justify-between gap-3 px-(--margin-x) pt-4">
                    <Button
                        variant="ghost"
                        onClick={() => router.visit('/admin/services')}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Services
                    </Button>

                    <div className="flex flex-wrap items-center gap-2">
                        {canPublish && can('product.service.publish') && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setPublishModalOpen(true)}
                                className="text-gray-600"
                            >
                                Publish
                            </Button>
                        )}
                        {can('product.service.edit') && (
                            <Link href={editLink}>
                                <Button
                                    size="sm"
                                    className="flex cursor-pointer items-center gap-1.5 bg-primary-600 text-white hover:bg-primary-700"
                                >
                                    <Edit className="h-3.5 w-3.5" />
                                    Edit Service
                                </Button>
                            </Link>
                        )}
                        {can('product.service.delete') && (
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
                    <ServiceDetail service={service} />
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
                        title: 'Publish Service',
                        description: `Are you sure you want to publish "${service.name}"? It will become visible to customers.`,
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
                        title: 'Delete Service',
                        description: `Are you sure you want to delete "${service.name}"? This action cannot be undone.`,
                    },
                }}
            />
        </>
    );
}

AdminServicesShow.layout = (page: React.ReactNode): React.ReactNode => (
    <AdminLayout>{page}</AdminLayout>
);
