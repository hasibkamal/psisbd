import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { ConfirmModal } from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import { Button } from '@/Core/Shared/components/button';
import type { Product } from '@/Modules/Product/admin';

import { ProductDetail } from '../../components/products/ProductDetail';

interface AdminProductsShowProps {
    product: Product;
}

/** Statuses a product can be published from. */
const PUBLISHABLE_STATUSES = new Set(['submitted', 'inactive']);

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminProductsShow({ product }: AdminProductsShowProps) {
    const status = product.status ?? 'draft';
    const canPublish = PUBLISHABLE_STATUSES.has(status);
    const { can } = usePermission();
    const editLink = `/admin/products/${product.id}/edit`;

    const [publishModalOpen, setPublishModalOpen] = useState(false);
    const [publishLoading, setPublishLoading] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const handlePublishConfirm = () => {
        setPublishLoading(true);
        router.post(
            `/admin/products/${product.id}/publish`,
            {},
            {
                onSuccess: () => toast.success('Product published'),
                onError: () => toast.error('Failed to publish product'),
                onFinish: () => {
                    setPublishLoading(false);
                    setPublishModalOpen(false);
                },
            },
        );
    };

    const handleDeleteConfirm = () => {
        setDeleteLoading(true);
        router.delete(`/admin/products/${product.id}`, {
            onSuccess: () => toast.success('Product deleted'),
            onError: () => {
                toast.error('Failed to delete product');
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
            <Head title={product.name} />

            <div className="transition-content w-full pb-10">
                {/* ── Action bar ─────────────────────────────────────────── */}
                <div className="transition-content flex flex-wrap items-center justify-between gap-3 px-(--margin-x) pt-4">
                    <Button
                        variant="ghost"
                        onClick={() => router.visit('/admin/products')}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Products
                    </Button>

                    <div className="flex flex-wrap items-center gap-2">
                        {canPublish && can('product.publish') && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setPublishModalOpen(true)}
                                className="text-gray-600"
                            >
                                Publish
                            </Button>
                        )}
                        {product.status === 'draft' && can('product.edit') && (
                            <Link href={editLink}>
                                <Button
                                    size="sm"
                                    className="flex cursor-pointer items-center gap-1.5 bg-primary-600 text-white hover:bg-primary-700"
                                >
                                    <Edit className="h-3.5 w-3.5" />
                                    Edit Product
                                </Button>
                            </Link>
                        )}
                        {can('product.delete') && (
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
                    <ProductDetail product={product} />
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
                        title: 'Publish Product',
                        description: `Are you sure you want to publish "${product.name}"? It will become visible to customers.`,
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
                        title: 'Delete Product',
                        description: `Are you sure you want to delete "${product.name}"? This action cannot be undone.`,
                    },
                }}
            />
        </>
    );
}

AdminProductsShow.layout = (page: React.ReactNode): React.ReactNode => (
    <AdminLayout>{page}</AdminLayout>
);
