import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    Calendar,
    Edit,
    Globe,
    Hash,
    ImageIcon,
    Package,
    Pencil,
    Search,
    Star,
    Tag,
    Trash2,
} from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';

import { ConfirmModal } from '@/Core/Admin/components';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import { Button } from '@/Core/Shared/components/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/Core/Shared/components/card';
import { Separator } from '@/Core/Shared/components/separator';
import type { ProductCategory } from '../../types/categories/category';

interface Props {
    category: ProductCategory;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function val(v: string | number | null | undefined): string {
    return v != null && String(v).trim() !== '' ? String(v) : '—';
}

function formatDate(v: string | null | undefined): string {
    if (!v) {
        return '—';
    }

    const d = new Date(v);

    return isNaN(d.getTime())
        ? '—'
        : d.toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
          });
}

function storageUrl(path: string | null | undefined): string | null {
    return path ? `/storage/${path}` : null;
}

const STATUS_CFG: Record<
    string,
    { badge: string; dot: string; label: string }
> = {
    active: {
        badge: 'border-emerald-200 bg-emerald-50 text-emerald-700',
        dot: 'bg-emerald-500',
        label: 'Active',
    },
    inactive: {
        badge: 'border-gray-200   bg-gray-50   text-gray-600',
        dot: 'bg-gray-400',
        label: 'Inactive',
    },
    draft: {
        badge: 'border-amber-200  bg-amber-50  text-amber-700',
        dot: 'bg-amber-400',
        label: 'Draft',
    },
};

// ─── Atoms ───────────────────────────────────────────────────────────────────

function StatTile({
    icon: Icon,
    label,
    value,
    scheme,
}: {
    icon: React.ElementType;
    label: string;
    value: React.ReactNode;
    scheme: 'amber' | 'blue' | 'emerald' | 'purple' | 'gray';
}) {
    const s = {
        amber: {
            wrap: 'border-amber-200  bg-gradient-to-br from-amber-50  to-amber-100/60',
            icon: 'bg-amber-100  text-amber-600',
            label: 'text-amber-500',
            value: 'text-amber-900',
        },
        blue: {
            wrap: 'border-blue-200   bg-gradient-to-br from-blue-50   to-blue-100/60',
            icon: 'bg-blue-100   text-blue-600',
            label: 'text-blue-500',
            value: 'text-blue-900',
        },
        emerald: {
            wrap: 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-emerald-100/60',
            icon: 'bg-emerald-100 text-emerald-600',
            label: 'text-emerald-600',
            value: 'text-emerald-900',
        },
        purple: {
            wrap: 'border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100/60',
            icon: 'bg-purple-100 text-purple-600',
            label: 'text-purple-500',
            value: 'text-purple-900',
        },
        gray: {
            wrap: 'border-gray-200   bg-gradient-to-br from-gray-50   to-gray-100/60',
            icon: 'bg-gray-100   text-gray-500',
            label: 'text-gray-400',
            value: 'text-gray-700',
        },
    }[scheme];

    return (
        <div className={`flex flex-col gap-3 rounded-xl border p-4 ${s.wrap}`}>
            <div className="flex items-center justify-between">
                <p
                    className={`text-[11px] font-semibold tracking-widest uppercase ${s.label}`}
                >
                    {label}
                </p>
                <div
                    className={`flex h-7 w-7 items-center justify-center rounded-lg ${s.icon}`}
                >
                    <Icon className="h-3.5 w-3.5" />
                </div>
            </div>
            <p
                className={`font-mono text-xl leading-none font-bold tracking-tight ${s.value}`}
            >
                {value}
            </p>
        </div>
    );
}

function FieldCard({
    icon: Icon,
    iconBg,
    label,
    value,
    mono = false,
}: {
    icon: React.ElementType;
    iconBg: string;
    label: string;
    value: React.ReactNode;
    mono?: boolean;
}) {
    return (
        <div className="flex items-start gap-3.5 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:border-gray-200 hover:shadow-md">
            <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
            >
                <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
                <p className="text-xs font-medium text-gray-400">{label}</p>
                <div
                    className={`mt-0.5 text-sm font-semibold text-gray-900 ${mono ? 'font-mono' : ''}`}
                >
                    {value}
                </div>
            </div>
        </div>
    );
}

function Field({
    icon: Icon,
    label,
    value,
}: {
    icon?: React.ElementType;
    label: string;
    value: React.ReactNode;
}) {
    return (
        <div className="flex items-start gap-2.5">
            {Icon && (
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                    <Icon className="h-3.5 w-3.5 text-gray-400" />
                </div>
            )}
            <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
                    {label}
                </p>
                <div className="mt-1 text-sm font-medium text-gray-800">
                    {value}
                </div>
            </div>
        </div>
    );
}

function SectionHead({
    icon: Icon,
    iconCls,
    title,
    action,
}: {
    icon: React.ElementType;
    iconCls: string;
    title: string;
    action?: React.ReactNode;
}) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconCls}`}
                >
                    <Icon className="h-4 w-4" />
                </div>
                <CardTitle className="text-base font-semibold">
                    {title}
                </CardTitle>
            </div>
            {action}
        </div>
    );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function AdminCategoriesShow({ category }: Props) {
    const status = category.status ?? 'inactive';
    const sCfg = STATUS_CFG[status] ?? STATUS_CFG.inactive;
    const editLink = `/admin/product-categories/${category.id}/edit`;
    const imageUrl = storageUrl(category.image);
    const ogImageUrl = storageUrl(category.seo_og_image);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const handleDeleteConfirm = () => {
        setDeleteLoading(true);
        router.delete(`/admin/product-categories/${category.id}`, {
            onSuccess: () => toast.success('Category deleted'),
            onError: () => {
                toast.error('Failed to delete category');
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
            <Head title={category.name} />

            <div className="transition-content w-full pb-10">
                {/* Action bar */}
                <div className="transition-content flex flex-wrap items-center justify-between gap-3 px-(--margin-x) pt-4">
                    <Button
                        variant="ghost"
                        onClick={() =>
                            router.visit('/admin/product-categories')
                        }
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Categories
                    </Button>
                    <div className="flex flex-wrap items-center gap-2">
                        <Link href={editLink}>
                            <Button
                                size="sm"
                                className="flex cursor-pointer items-center gap-1.5 bg-primary-600 text-white hover:bg-primary-700"
                            >
                                <Edit className="h-3.5 w-3.5" />
                                Edit Category
                            </Button>
                        </Link>
                        <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => setDeleteModalOpen(true)}
                            className="flex items-center gap-1.5"
                        >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                        </Button>
                    </div>
                </div>

                <div className="transition-content space-y-6 px-(--margin-x) pt-5">
                    {/* Hero card */}
                    <Card className="overflow-hidden rounded-2xl shadow-sm">
                        <CardContent className="grid grid-cols-1 gap-0 p-0 lg:grid-cols-5">
                            {/* Left – identity */}
                            <div className="flex flex-col gap-6 border-b border-gray-100 p-7 lg:col-span-3 lg:border-r lg:border-b-0">
                                <div className="flex items-start gap-5">
                                    {imageUrl ? (
                                        <img
                                            src={imageUrl}
                                            alt={category.name}
                                            className="h-24 w-24 shrink-0 rounded-2xl border border-gray-100 object-cover shadow-md"
                                        />
                                    ) : (
                                        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 shadow-md">
                                            <ImageIcon className="h-10 w-10 text-blue-300" />
                                        </div>
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <h2 className="text-xl leading-snug font-bold text-gray-900">
                                            {category.name}
                                        </h2>
                                        {category.slug && (
                                            <p className="mt-0.5 font-mono text-sm text-gray-400">
                                                /{category.slug}
                                            </p>
                                        )}
                                        <div className="mt-3 flex flex-wrap items-center gap-2">
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${sCfg.badge}`}
                                            >
                                                <span
                                                    className={`h-1.5 w-1.5 rounded-full ${sCfg.dot}`}
                                                />
                                                {sCfg.label}
                                            </span>
                                            {category.is_featured && (
                                                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                                                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                                                    Featured
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <Separator />

                                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-400">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-3.5 w-3.5" />
                                        Added {formatDate(category.created_at)}
                                    </span>
                                    {category.sort_order != null && (
                                        <span className="flex items-center gap-1">
                                            <Hash className="h-3.5 w-3.5" />
                                            Sort: {category.sort_order}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Right – stats */}
                            <div className="flex flex-col gap-4 p-7 lg:col-span-2">
                                <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                                    Overview
                                </p>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                                    <StatTile
                                        icon={Package}
                                        label="Total Products"
                                        scheme="blue"
                                        value={category.products_count ?? 0}
                                    />
                                    <StatTile
                                        icon={Hash}
                                        label="Sort Order"
                                        scheme="gray"
                                        value={val(category.sort_order)}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* General Information */}
                    <Card className="rounded-2xl shadow-sm">
                        <CardHeader className="pb-4">
                            <SectionHead
                                icon={Tag}
                                iconCls="bg-blue-100 text-blue-600"
                                title="General Information"
                                action={
                                    <Link href={editLink}>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 cursor-pointer text-gray-400 hover:bg-blue-50 hover:text-blue-600"
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                }
                            />
                        </CardHeader>
                        <Separator />
                        <CardContent className="space-y-5 pt-5">
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                <FieldCard
                                    icon={Tag}
                                    iconBg="bg-blue-100   text-blue-600"
                                    label="Name"
                                    value={val(category.name)}
                                />
                                <FieldCard
                                    icon={Globe}
                                    iconBg="bg-gray-100   text-gray-500"
                                    label="Slug"
                                    value={val(category.slug)}
                                    mono
                                />
                                <FieldCard
                                    icon={Hash}
                                    iconBg="bg-gray-100   text-gray-500"
                                    label="Sort Order"
                                    value={val(category.sort_order)}
                                />
                                <FieldCard
                                    icon={Calendar}
                                    iconBg="bg-gray-100   text-gray-500"
                                    label="Created"
                                    value={formatDate(category.created_at)}
                                />
                                <FieldCard
                                    icon={Calendar}
                                    iconBg="bg-gray-100   text-gray-500"
                                    label="Updated"
                                    value={formatDate(category.updated_at)}
                                />
                            </div>

                            {category.description && (
                                <>
                                    <Separator />
                                    <div className="flex items-start gap-3.5 rounded-xl border border-gray-100 bg-gray-50 p-5">
                                        <Tag className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
                                        <div className="min-w-0 flex-1">
                                            <p className="mb-2 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
                                                Description
                                            </p>
                                            <p className="text-sm leading-relaxed text-gray-700">
                                                {category.description}
                                            </p>
                                        </div>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>

                    {/* SEO */}
                    {(category.seo_meta_title ||
                        category.seo_meta_description ||
                        category.seo_og_title ||
                        category.seo_og_image) && (
                        <Card className="rounded-2xl shadow-sm">
                            <CardHeader className="pb-4">
                                <SectionHead
                                    icon={Search}
                                    iconCls="bg-teal-100 text-teal-600"
                                    title="SEO"
                                />
                            </CardHeader>
                            <Separator />
                            <CardContent className="space-y-6 pt-5">
                                <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                                    <Field
                                        icon={Search}
                                        label="Meta Title"
                                        value={val(category.seo_meta_title)}
                                    />
                                    {category.seo_meta_description && (
                                        <div className="sm:col-span-2">
                                            <Field
                                                label="Meta Description"
                                                value={
                                                    category.seo_meta_description
                                                }
                                            />
                                        </div>
                                    )}
                                    {category.seo_meta_keywords && (
                                        <div className="sm:col-span-2">
                                            <Field
                                                label="Meta Keywords"
                                                value={
                                                    <div className="mt-1 flex flex-wrap gap-1.5">
                                                        {category.seo_meta_keywords
                                                            .split(',')
                                                            .map((k) =>
                                                                k.trim(),
                                                            )
                                                            .filter(Boolean)
                                                            .map((k) => (
                                                                <span
                                                                    key={k}
                                                                    className="rounded-md border border-gray-200 bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700"
                                                                >
                                                                    {k}
                                                                </span>
                                                            ))}
                                                    </div>
                                                }
                                            />
                                        </div>
                                    )}
                                </div>

                                {(category.seo_og_title ||
                                    category.seo_og_description ||
                                    ogImageUrl) && (
                                    <>
                                        <Separator />
                                        <div className="flex items-start gap-6">
                                            {ogImageUrl && (
                                                <img
                                                    src={ogImageUrl}
                                                    alt="OG preview"
                                                    className="h-24 w-40 shrink-0 rounded-xl border border-gray-200 object-cover shadow-sm"
                                                />
                                            )}
                                            <div className="flex-1 space-y-4">
                                                <Field
                                                    label="OG Title"
                                                    value={val(
                                                        category.seo_og_title,
                                                    )}
                                                />
                                                <Field
                                                    label="OG Description"
                                                    value={val(
                                                        category.seo_og_description,
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </>
                                )}
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>

            <ConfirmModal
                show={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onOk={handleDeleteConfirm}
                confirmLoading={deleteLoading}
                messages={{
                    pending: {
                        title: 'Delete Category',
                        description: `Are you sure you want to delete "${category.name}"? This action cannot be undone.`,
                    },
                }}
            />
        </>
    );
}

AdminCategoriesShow.layout = (page: React.ReactNode): React.ReactNode => (
    <AdminLayout>{page}</AdminLayout>
);
