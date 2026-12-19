import { Link } from '@inertiajs/react';
import {
    BookOpen,
    Calendar,
    ExternalLink,
    FileText,
    FolderOpen,
    Globe,
    Hash,
    ImageIcon,
    Package,
    Pencil,
    Search,
    Star,
    Tag,
} from 'lucide-react';
import React from 'react';

import { Badge } from '@/Core/Shared/components/badge';
import { Button } from '@/Core/Shared/components/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/Core/Shared/components/card';
import { Separator } from '@/Core/Shared/components/separator';
import { tableWidthToMinWidth } from '@/Core/Shared/utils/rich-text';
import type { Product } from '@/Modules/Product/admin';

interface ProductDetailProps {
    product: Product;
    /** Both default to true so every existing caller keeps showing these sections unless it opts out. */
    showSpecifications?: boolean;
    showSeo?: boolean;
    /** Rendered right after the Classification section. */
    afterClassification?: React.ReactNode;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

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

// ─── Status config ────────────────────────────────────────────────────────────

const STATUS_CFG: Record<
    string,
    { badge: string; dot: string; label: string }
> = {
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
    request: {
        badge: 'border-blue-200   bg-blue-50   text-blue-700',
        dot: 'bg-blue-400',
        label: 'Request',
    },
    published: {
        badge: 'border-emerald-200 bg-emerald-50 text-emerald-700',
        dot: 'bg-emerald-500',
        label: 'Published',
    },
    archived: {
        badge: 'border-red-200    bg-red-50    text-red-700',
        dot: 'bg-red-400',
        label: 'Archived',
    },
};

// ─── Atoms ────────────────────────────────────────────────────────────────────

function StatTile({
    icon: Icon,
    label,
    value,
    sub,
    scheme,
}: {
    icon: React.ElementType;
    label: string;
    value: React.ReactNode;
    sub?: string;
    scheme: 'amber' | 'blue' | 'emerald' | 'purple' | 'gray';
}) {
    const schemes = {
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
        <div
            className={`flex flex-col gap-3 rounded-xl border p-4 ${schemes.wrap}`}
        >
            <div className="flex items-center justify-between">
                <p
                    className={`text-[11px] font-semibold tracking-widest uppercase ${schemes.label}`}
                >
                    {label}
                </p>
                <div
                    className={`flex h-7 w-7 items-center justify-center rounded-lg ${schemes.icon}`}
                >
                    <Icon className="h-3.5 w-3.5" />
                </div>
            </div>
            <p
                className={`font-mono text-xl leading-none font-bold tracking-tight ${schemes.value}`}
            >
                {value}
            </p>
            {sub && (
                <p className={`text-[11px] font-medium ${schemes.label}`}>
                    {sub}
                </p>
            )}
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
        <div className="flex items-start gap-3.5 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-200 hover:border-gray-200 hover:shadow-md">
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
    mono = false,
}: {
    icon?: React.ElementType;
    label: string;
    value: React.ReactNode;
    mono?: boolean;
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
                <div
                    className={`mt-1 text-sm font-medium text-gray-800 ${mono ? 'font-mono' : ''}`}
                >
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

// ─── Component ────────────────────────────────────────────────────────────────

export function ProductDetail({
    product,
    showSpecifications = true,
    showSeo = true,
    afterClassification,
}: ProductDetailProps) {
    const status = product.status ?? 'draft';
    const sCfg = STATUS_CFG[status] ?? STATUS_CFG.draft;
    const editLink = `/admin/products/${product.id}/edit`;

    const ogImageUrl = storageUrl(product.seo_og_image);

    return (
        <div className="space-y-6">
            {/* ── Hero card ──────────────────────────────────────── */}
            <Card className="overflow-hidden rounded-2xl shadow-sm">
                <CardContent className="grid grid-cols-1 gap-0 p-0 lg:grid-cols-5">
                    {/* Left – identity */}
                    <div className="flex flex-col gap-6 border-b border-gray-100 p-7 lg:col-span-3 lg:border-r lg:border-b-0 lg:pr-8">
                        <div className="flex items-start gap-5">
                            {/* Primary image or placeholder */}
                            {product.image_url ? (
                                <img
                                    src={product.image_url}
                                    alt={product.name}
                                    className="h-24 w-24 shrink-0 rounded-2xl border border-gray-100 object-cover shadow-md"
                                />
                            ) : (
                                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 shadow-md">
                                    <Package className="h-10 w-10 text-primary-300" />
                                </div>
                            )}

                            {/* Name + badges */}
                            <div className="min-w-0 flex-1">
                                <h2 className="text-xl leading-snug font-bold text-gray-900">
                                    {product.name}
                                </h2>

                                {/* Status + feature badges */}
                                <div className="mt-3 flex flex-wrap items-center gap-2">
                                    <span
                                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${sCfg.badge}`}
                                    >
                                        <span
                                            className={`h-1.5 w-1.5 rounded-full ${sCfg.dot}`}
                                        />
                                        {sCfg.label}
                                    </span>

                                    {product.is_featured && (
                                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                                            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                                            Featured
                                        </span>
                                    )}

                                    {product.is_archive && (
                                        <Badge
                                            variant="destructive"
                                            className="text-xs"
                                        >
                                            Archived
                                        </Badge>
                                    )}
                                </div>
                            </div>
                        </div>

                        <Separator />

                        {/* Classification chips */}
                        <div className="flex flex-wrap gap-2">
                            {product.category && (
                                <div className="flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5">
                                    <Tag className="h-3.5 w-3.5 text-blue-400" />
                                    <span className="text-xs font-medium text-blue-700">
                                        {product.category.name}
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Meta row */}
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-400">
                            <span className="flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" />
                                Added {formatDate(product.created_at)}
                            </span>
                            {product.sort_order != null && (
                                <span className="flex items-center gap-1">
                                    <Hash className="h-3.5 w-3.5" />
                                    Sort: {product.sort_order}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Right – stat tiles */}
                    <div className="flex flex-col gap-4 p-7 lg:col-span-2">
                        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                            Key Metrics
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                            <StatTile
                                icon={Star}
                                label="Featured"
                                scheme="amber"
                                value={product.is_featured ? 'Yes' : 'No'}
                            />
                            <StatTile
                                icon={Tag}
                                label="Category"
                                scheme="blue"
                                value={val(product.category?.name)}
                            />
                            <StatTile
                                icon={ImageIcon}
                                label="Image"
                                scheme="purple"
                                value={product.image_url ? 'Yes' : 'No'}
                            />
                            <StatTile
                                icon={Hash}
                                label="Sort Order"
                                scheme="gray"
                                value={val(product.sort_order)}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* ── General Information ──────────────────────────── */}
            <Card className="rounded-2xl shadow-sm">
                <CardHeader className="pb-4">
                    <SectionHead
                        icon={FileText}
                        iconCls="bg-primary-100 text-primary-600"
                        title="General information"
                        action={
                            <Link href={editLink}>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 cursor-pointer text-gray-400 hover:bg-primary-50 hover:text-primary-600"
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
                            icon={Hash}
                            iconBg="bg-electric-100 text-electric-600"
                            label="Slug"
                            value={val(product.slug)}
                            mono
                        />
                        <FieldCard
                            icon={Calendar}
                            iconBg="bg-gray-100   text-gray-500"
                            label="Created"
                            value={formatDate(product.created_at)}
                        />
                        <FieldCard
                            icon={Calendar}
                            iconBg="bg-gray-100   text-gray-500"
                            label="Updated"
                            value={formatDate(product.updated_at)}
                        />
                    </div>

                    {product.description && (
                        <>
                            <Separator />
                            <div className="flex items-start gap-3.5 rounded-xl border border-gray-100 bg-gray-50 p-5">
                                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
                                <div className="min-w-0 flex-1">
                                    <p className="mb-2 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
                                        Description
                                    </p>
                                    <div
                                        className="rte-content rte-readonly overflow-x-auto leading-relaxed text-gray-700"
                                        dangerouslySetInnerHTML={{
                                            __html: tableWidthToMinWidth(
                                                product.description,
                                            ),
                                        }}
                                    />
                                </div>
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>

            {/* ── Specifications ──────────────────────────────── */}
            {showSpecifications && !!product.specifications && (
                <Card className="rounded-2xl shadow-sm">
                    <CardHeader className="pb-4">
                        <SectionHead
                            icon={BookOpen}
                            iconCls="bg-indigo-100 text-indigo-600"
                            title="Specifications"
                        />
                    </CardHeader>
                    <Separator />
                    <CardContent className="pt-5">
                        <div
                            className="rte-content rte-readonly overflow-x-auto leading-relaxed text-gray-700"
                            dangerouslySetInnerHTML={{
                                __html: tableWidthToMinWidth(
                                    product.specifications as string,
                                ),
                            }}
                        />
                    </CardContent>
                </Card>
            )}

            {/* ── Classification ──────────────────────────────── */}
            <Card className="rounded-2xl shadow-sm">
                <CardHeader className="pb-4">
                    <SectionHead
                        icon={FolderOpen}
                        iconCls="bg-electric-100 text-electric-600"
                        title="Classification"
                    />
                </CardHeader>
                <Separator />
                <CardContent className="grid grid-cols-2 gap-x-8 gap-y-5 pt-5">
                    <Field
                        icon={Tag}
                        label="Category"
                        value={val(product.category?.name)}
                    />
                </CardContent>
            </Card>

            {afterClassification}

            {/* ── Media ───────────────────────────────────────── */}
            <Card className="rounded-2xl shadow-sm">
                <CardHeader className="pb-4">
                    <SectionHead
                        icon={ImageIcon}
                        iconCls="bg-pink-100 text-pink-600"
                        title="Media"
                    />
                </CardHeader>
                <Separator />
                <CardContent className="space-y-6 pt-5">
                    {product.image_url ? (
                        <img
                            src={product.image_url}
                            alt={product.name}
                            className="h-40 w-40 rounded-xl border border-gray-200 object-cover shadow-sm"
                        />
                    ) : (
                        <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-gray-200 p-5 text-sm text-gray-400">
                            <ImageIcon className="h-4 w-4 shrink-0" />
                            No image uploaded yet.
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* ── SEO ─────────────────────────────────────────── */}
            {showSeo &&
                (product.seo_meta_title ||
                    product.seo_meta_description ||
                    product.seo_og_title ||
                    product.seo_og_image) && (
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
                            {/* Meta */}
                            <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                                <Field
                                    icon={Search}
                                    label="Meta Title"
                                    value={val(product.seo_meta_title)}
                                />
                                <Field
                                    icon={Globe}
                                    label="Canonical URL"
                                    value={
                                        product.seo_canonical_url ? (
                                            <a
                                                href={product.seo_canonical_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1 text-primary-600 hover:underline"
                                            >
                                                {product.seo_canonical_url}{' '}
                                                <ExternalLink className="h-3 w-3 shrink-0" />
                                            </a>
                                        ) : (
                                            '—'
                                        )
                                    }
                                />
                                {product.seo_meta_description && (
                                    <div className="sm:col-span-2">
                                        <Field
                                            label="Meta Description"
                                            value={product.seo_meta_description}
                                        />
                                    </div>
                                )}
                                {product.seo_meta_keywords && (
                                    <div className="sm:col-span-2">
                                        <Field
                                            label="Meta Keywords"
                                            value={
                                                <div className="mt-1 flex flex-wrap gap-1.5">
                                                    {product.seo_meta_keywords
                                                        .split(',')
                                                        .map((k) => k.trim())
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

                            {/* OG */}
                            {(product.seo_og_title ||
                                product.seo_og_description ||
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
                                                    product.seo_og_title,
                                                )}
                                            />
                                            <Field
                                                label="OG Description"
                                                value={val(
                                                    product.seo_og_description,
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
    );
}
