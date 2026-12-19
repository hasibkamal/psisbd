import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowUpDown,
    Briefcase,
    Building2,
    Calendar,
    Clock,
    Edit,
    Quote,
    Star,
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
    Testimonial,
    TestimonialStatus,
} from '@/Modules/CMS/admin/types/testimonials/testimonial';

interface AdminTestimonialsShowProps {
    testimonial: Testimonial;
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

const STATUS_CFG: Record<
    TestimonialStatus,
    { badge: string; dot: string; label: string }
> = {
    active: {
        badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        dot: 'bg-emerald-500',
        label: 'Active',
    },
    inactive: {
        badge: 'bg-gray-100 text-gray-600 border-gray-200',
        dot: 'bg-gray-400',
        label: 'Inactive',
    },
};

/** Icon tile + label + value, used in the hero stats row. */
function Stat({
    icon: Icon,
    iconCls,
    label,
    value,
}: {
    icon: React.ElementType;
    iconCls: string;
    label: string;
    value: React.ReactNode;
}) {
    return (
        <div className="flex items-center gap-3.5">
            <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${iconCls}`}
            >
                <Icon className="h-4 w-4" />
            </div>
            <div>
                <p className="text-xs text-gray-400">{label}</p>
                <p className="text-sm font-semibold text-gray-900">{value}</p>
            </div>
        </div>
    );
}

export default function AdminTestimonialsShow({
    testimonial,
}: AdminTestimonialsShowProps) {
    const sCfg = STATUS_CFG[testimonial.status ?? 'inactive'];
    const role = [testimonial.designation, testimonial.company]
        .filter(Boolean)
        .join(', ');

    return (
        <>
            <Head title={testimonial.name} />

            <div className="transition-content w-full pb-10">
                <div className="transition-content flex flex-wrap items-center justify-between gap-3 px-(--margin-x) pt-4">
                    <Button
                        variant="ghost"
                        onClick={() => router.visit('/admin/cms/testimonials')}
                        className="flex cursor-pointer items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Testimonials
                    </Button>

                    <Link
                        href={`/admin/cms/testimonials/${testimonial.id}/edit`}
                    >
                        <Button
                            size="sm"
                            className="flex cursor-pointer items-center gap-1.5"
                        >
                            <Edit className="h-3.5 w-3.5" />
                            Edit Testimonial
                        </Button>
                    </Link>
                </div>

                <div className="transition-content space-y-6 px-(--margin-x) pt-5">
                    <Card className="rounded-2xl shadow-sm">
                        <CardContent className="p-7">
                            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                                {testimonial.photo ? (
                                    <img
                                        src={testimonial.photo}
                                        alt={testimonial.name}
                                        className="size-28 shrink-0 rounded-full object-cover shadow-sm ring-1 ring-gray-100"
                                    />
                                ) : (
                                    <div className="flex size-28 shrink-0 items-center justify-center rounded-full bg-gray-100 text-3xl font-semibold text-gray-500">
                                        {testimonial.name
                                            .charAt(0)
                                            .toUpperCase()}
                                    </div>
                                )}

                                <div className="min-w-0 flex-1">
                                    <h2 className="text-xl leading-tight font-bold break-words text-gray-900">
                                        {testimonial.name}
                                    </h2>
                                    {role && (
                                        <p className="mt-1 text-sm text-gray-500">
                                            {role}
                                        </p>
                                    )}

                                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${sCfg.badge}`}
                                        >
                                            <span
                                                className={`h-1.5 w-1.5 rounded-full ${sCfg.dot}`}
                                            />
                                            {sCfg.label}
                                        </span>
                                        {Boolean(testimonial.is_archive) && (
                                            <Badge variant="destructive">
                                                Archived
                                            </Badge>
                                        )}
                                    </div>

                                    <Separator className="my-6" />

                                    <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                                        <Stat
                                            icon={Star}
                                            iconCls="bg-amber-50 text-amber-500"
                                            label="Rating"
                                            value={
                                                testimonial.rating
                                                    ? `${testimonial.rating}/5`
                                                    : '—'
                                            }
                                        />
                                        <Stat
                                            icon={ArrowUpDown}
                                            iconCls="bg-purple-50 text-purple-500"
                                            label="Sort order"
                                            value={testimonial.sort_order}
                                        />
                                        <Stat
                                            icon={Calendar}
                                            iconCls="bg-gray-100 text-gray-500"
                                            label="Created"
                                            value={formatDate(
                                                testimonial.created_at,
                                            )}
                                        />
                                        <Stat
                                            icon={Clock}
                                            iconCls="bg-blue-50 text-blue-500"
                                            label="Updated"
                                            value={formatDate(
                                                testimonial.updated_at,
                                            )}
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="gap-2 rounded-2xl shadow-sm">
                        <CardHeader className="pb-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                                    <Quote className="h-4 w-4" />
                                </div>
                                <CardTitle className="text-base font-semibold">
                                    Message
                                </CardTitle>
                            </div>
                        </CardHeader>
                        <Separator />
                        <CardContent className="space-y-5 pt-5">
                            <p className="rounded-xl border border-gray-100 bg-gray-50 p-5 text-sm leading-relaxed whitespace-pre-line text-gray-700">
                                {testimonial.message}
                            </p>
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div className="flex items-start gap-2.5">
                                    <Briefcase className="mt-0.5 h-3.5 w-3.5 text-gray-400" />
                                    <div>
                                        <p className="text-xs font-medium text-gray-400">
                                            Designation
                                        </p>
                                        <p className="text-sm font-medium text-gray-800">
                                            {testimonial.designation ?? '—'}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2.5">
                                    <Building2 className="mt-0.5 h-3.5 w-3.5 text-gray-400" />
                                    <div>
                                        <p className="text-xs font-medium text-gray-400">
                                            Company
                                        </p>
                                        <p className="text-sm font-medium text-gray-800">
                                            {testimonial.company ?? '—'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

AdminTestimonialsShow.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
