import { Head, Link, router } from '@inertiajs/react';
import {
    AlignLeft,
    ArrowLeft,
    ArrowUpDown,
    Calendar,
    Clock,
    Edit,
    FileText,
    Image as ImageIcon,
    Link2,
    MessageSquare,
    Power,
    Search,
    Share2,
    Tag,
    Type,
} from 'lucide-react';
import React from 'react';

import AdminLayout from '@/Core/Layouts/AdminLayout';
import { Badge } from '@/Core/Shared/components/badge';
import { Button } from '@/Core/Shared/components/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/Core/Shared/components/card';
import { Separator } from '@/Core/Shared/components/separator';
import type {
    Slider,
    SliderStatus,
} from '@/Modules/CMS/admin/types/sliders/slider';

interface AdminSlidersShowProps {
    slider: Slider;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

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

function val(v: string | number | null | undefined): string {
    return v != null && String(v).trim() !== '' ? String(v) : '—';
}

// ─── Config ───────────────────────────────────────────────────────────────────

const STATUS_CFG: Record<
    'active' | 'inactive',
    { badge: string; dot: string; label: string }
> = {
    active: {
        badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        dot: 'bg-emerald-500',
        label: 'Active',
    },
    inactive: {
        badge: 'bg-gray-100   text-gray-600   border-gray-200',
        dot: 'bg-gray-400',
        label: 'Inactive',
    },
};

// ─── Atoms ────────────────────────────────────────────────────────────────────

/** Plain icon + label + value — denser sections */
function Field({
    icon: Icon,
    label,
    value,
    className = '',
}: {
    icon?: React.ElementType;
    label: string;
    value: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={`flex min-w-0 items-start gap-2.5 ${className}`}>
            {Icon && (
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                    <Icon className="h-3.5 w-3.5 text-gray-400" />
                </div>
            )}
            <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-gray-400">{label}</p>
                <div className="mt-0.5 text-sm font-medium break-words text-gray-800">
                    {value}
                </div>
            </div>
        </div>
    );
}

/** Card section header with coloured icon + title */
function SectionHead({
    icon: Icon,
    iconCls,
    title,
}: {
    icon: React.ElementType;
    iconCls: string;
    title: string;
}) {
    return (
        <div className="flex items-center gap-3">
            <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconCls}`}
            >
                <Icon className="h-4 w-4" />
            </div>
            <CardTitle className="text-base font-semibold">{title}</CardTitle>
        </div>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminSlidersShow({ slider }: AdminSlidersShowProps) {
    const status: SliderStatus = slider.status ?? 'inactive';
    const sCfg = STATUS_CFG[status] ?? STATUS_CFG.inactive;

    return (
        <>
            <Head title={slider.title} />

            <div className="transition-content w-full pb-10">
                {/* Action bar */}
                <div className="transition-content flex flex-wrap items-center justify-between gap-3 px-(--margin-x) pt-4">
                    <Button
                        variant="ghost"
                        onClick={() => router.visit('/admin/cms/sliders')}
                        className="flex cursor-pointer items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Sliders
                    </Button>

                    <Link href={`/admin/cms/sliders/${slider.id}/edit`}>
                        <Button
                            size="sm"
                            className="flex cursor-pointer items-center gap-1.5"
                        >
                            <Edit className="h-3.5 w-3.5" />
                            Edit Slider
                        </Button>
                    </Link>
                </div>

                <div className="transition-content space-y-6 px-(--margin-x) pt-5">
                    {/* ── Hero panel ─────────────────────────────────────── */}
                    <Card className="rounded-2xl shadow-sm">
                        <CardContent className="p-7">
                            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                                <img
                                    src={slider.image}
                                    alt={slider.title}
                                    className="aspect-video w-full shrink-0 rounded-xl object-cover shadow-sm ring-1 ring-gray-100 lg:w-2/5"
                                />

                                <div className="min-w-0 flex-1">
                                    <h2 className="min-w-0 text-xl leading-tight font-bold break-words text-gray-900">
                                        {slider.title}
                                    </h2>

                                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${sCfg.badge}`}
                                        >
                                            <span
                                                className={`h-1.5 w-1.5 rounded-full ${sCfg.dot}`}
                                            />
                                            {sCfg.label}
                                        </span>
                                        {Boolean(slider.is_archive) && (
                                            <Badge variant="destructive">
                                                Archived
                                            </Badge>
                                        )}
                                    </div>

                                    <Separator className="my-6" />

                                    <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                                        <div className="flex items-center gap-3.5">
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                                                <Power className="h-4 w-4 text-blue-500" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Active
                                                </p>
                                                <p className="text-sm font-semibold text-gray-900">
                                                    {slider.is_active
                                                        ? 'Yes'
                                                        : 'No'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3.5">
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-50">
                                                <ArrowUpDown className="h-4 w-4 text-purple-500" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Sort order
                                                </p>
                                                <p className="text-sm font-semibold text-gray-900">
                                                    {slider.sort_order}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3.5">
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                                                <Calendar className="h-4 w-4 text-gray-500" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Created
                                                </p>
                                                <p className="text-sm font-semibold text-gray-900">
                                                    {formatDate(
                                                        slider.created_at,
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3.5">
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-50">
                                                <Clock className="h-4 w-4 text-primary-500" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Updated
                                                </p>
                                                <p className="text-sm font-semibold text-gray-900">
                                                    {formatDate(
                                                        slider.updated_at,
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* ── Description ──────────────────────────────────── */}
                    <Card className="gap-2 rounded-2xl shadow-sm">
                        <CardHeader className="pb-4">
                            <SectionHead
                                icon={FileText}
                                iconCls="bg-blue-100 text-blue-600"
                                title="Description"
                            />
                        </CardHeader>
                        <Separator />
                        <CardContent className="pt-5">
                            {slider.description ? (
                                <div className="flex items-start gap-3.5 rounded-xl border border-gray-100 bg-gray-50 p-5">
                                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
                                    <p className="text-sm leading-relaxed whitespace-pre-line text-gray-700">
                                        {slider.description}
                                    </p>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-gray-200 p-5 text-sm text-gray-400">
                                    <FileText className="h-4 w-4 shrink-0" />
                                    No description added yet.
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* ── SEO information ──────────────────────────────── */}
                    <Card className="gap-2 rounded-2xl shadow-sm">
                        <CardHeader className="pb-4">
                            <SectionHead
                                icon={Search}
                                iconCls="bg-green-100 text-green-600"
                                title="SEO information"
                            />
                        </CardHeader>
                        <Separator />
                        <CardContent className="pt-5">
                            <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                                <Field
                                    icon={Type}
                                    label="Meta title"
                                    value={val(slider.seo_meta_title)}
                                />
                                <Field
                                    icon={Tag}
                                    label="Meta keywords"
                                    value={val(slider.seo_meta_keywords)}
                                />
                                <Field
                                    icon={Share2}
                                    label="OG title"
                                    value={val(slider.seo_og_title)}
                                />
                                <Field
                                    icon={AlignLeft}
                                    label="Meta description"
                                    value={val(slider.seo_meta_description)}
                                    className="sm:col-span-2 lg:col-span-3"
                                />
                                <Field
                                    icon={MessageSquare}
                                    label="OG description"
                                    value={val(slider.seo_og_description)}
                                    className="sm:col-span-2 lg:col-span-3"
                                />
                                <Field
                                    icon={Link2}
                                    label="Canonical URL"
                                    value={
                                        slider.seo_canonical_url ? (
                                            <a
                                                href={slider.seo_canonical_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="break-all text-primary-600 hover:underline"
                                            >
                                                {slider.seo_canonical_url}
                                            </a>
                                        ) : (
                                            '—'
                                        )
                                    }
                                    className="sm:col-span-2 lg:col-span-3"
                                />
                                <Field
                                    icon={ImageIcon}
                                    label="OG image URL"
                                    value={
                                        slider.seo_og_image ? (
                                            <a
                                                href={slider.seo_og_image}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="break-all text-primary-600 hover:underline"
                                            >
                                                {slider.seo_og_image}
                                            </a>
                                        ) : (
                                            '—'
                                        )
                                    }
                                    className="sm:col-span-2 lg:col-span-3"
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

AdminSlidersShow.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
