import { Head, router } from '@inertiajs/react';
import {
    ArrowLeft,
    Building2,
    Calendar,
    Globe,
    Mail,
    MailOpen,
    MessageSquare,
    Phone,
    Tag,
    Trash2,
} from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';

import { ConfirmModal } from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import { Button } from '@/Core/Shared/components/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/Core/Shared/components/card';
import { Separator } from '@/Core/Shared/components/separator';
import { formatContactDate } from '@/Modules/CMS/admin/components/contacts/columns';
import type {
    Contact,
    ContactStatus,
} from '@/Modules/CMS/admin/types/contacts/contact';

interface AdminContactsShowProps {
    contact: Contact;
}

const STATUS_CFG: Record<
    ContactStatus,
    { badge: string; dot: string; label: string }
> = {
    new: {
        badge: 'bg-blue-100 text-blue-700 border-blue-200',
        dot: 'bg-blue-500',
        label: 'New',
    },
    read: {
        badge: 'bg-gray-100 text-gray-600 border-gray-200',
        dot: 'bg-gray-400',
        label: 'Read',
    },
};

/** Icon + label + value, used for the sender's details. */
function Detail({
    icon: Icon,
    label,
    children,
}: {
    icon: React.ElementType;
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-start gap-2.5">
            <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400" />
            <div className="min-w-0">
                <p className="text-xs font-medium text-gray-400">{label}</p>
                <div className="text-sm font-medium break-words text-gray-800">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default function AdminContactsShow({ contact }: AdminContactsShowProps) {
    const { can } = usePermission();
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const sCfg = STATUS_CFG[contact.status ?? 'new'];
    const isRead = contact.status === 'read';

    const handleDelete = () => {
        setDeleting(true);
        router.delete(`/admin/cms/contacts/${contact.id}`, {
            onSuccess: () =>
                toast.success('Contact message deleted successfully'),
            onError: () => toast.error('Failed to delete contact message'),
            onFinish: () => {
                setDeleting(false);
                setDeleteModalOpen(false);
            },
        });
    };

    return (
        <>
            <Head title={`Message from ${contact.name}`} />

            <div className="transition-content w-full pb-10">
                <div className="transition-content flex flex-wrap items-center justify-between gap-3 px-(--margin-x) pt-4">
                    <Button
                        variant="ghost"
                        onClick={() => router.visit('/admin/cms/contacts')}
                        className="flex cursor-pointer items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Contact Messages
                    </Button>

                    <div className="flex items-center gap-2">
                        {can('cms.contact.edit') && (
                            <Button
                                size="sm"
                                variant="outline"
                                className="flex cursor-pointer items-center gap-1.5"
                                onClick={() =>
                                    router.post(
                                        `/admin/cms/contacts/${contact.id}/toggle-read`,
                                        {},
                                        { preserveScroll: true },
                                    )
                                }
                            >
                                {isRead ? (
                                    <Mail className="h-3.5 w-3.5" />
                                ) : (
                                    <MailOpen className="h-3.5 w-3.5" />
                                )}
                                {isRead ? 'Mark as unread' : 'Mark as read'}
                            </Button>
                        )}
                        {can('cms.contact.delete') && (
                            <Button
                                size="sm"
                                variant="destructive"
                                className="flex cursor-pointer items-center gap-1.5"
                                onClick={() => setDeleteModalOpen(true)}
                            >
                                <Trash2 className="h-3.5 w-3.5" />
                                Delete
                            </Button>
                        )}
                    </div>
                </div>

                <div className="transition-content space-y-6 px-(--margin-x) pt-5">
                    <Card className="rounded-2xl shadow-sm">
                        <CardContent className="p-7">
                            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                                <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-gray-100 text-2xl font-semibold text-gray-500">
                                    {contact.name.charAt(0).toUpperCase()}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h2 className="text-xl leading-tight font-bold break-words text-gray-900">
                                        {contact.name}
                                    </h2>
                                    {contact.company && (
                                        <p className="mt-1 text-sm text-gray-500">
                                            {contact.company}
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
                                    </div>

                                    <Separator className="my-6" />

                                    <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                                        <Detail icon={Mail} label="Email">
                                            <a
                                                href={`mailto:${contact.email}`}
                                                className="text-primary-600 hover:underline"
                                            >
                                                {contact.email}
                                            </a>
                                        </Detail>
                                        <Detail icon={Phone} label="Phone">
                                            {contact.phone ? (
                                                <a
                                                    href={`tel:${contact.phone.replace(/\s/g, '')}`}
                                                    className="text-primary-600 hover:underline"
                                                >
                                                    {contact.phone}
                                                </a>
                                            ) : (
                                                '—'
                                            )}
                                        </Detail>
                                        <Detail
                                            icon={Building2}
                                            label="Company"
                                        >
                                            {contact.company ?? '—'}
                                        </Detail>
                                        <Detail icon={Tag} label="Topic">
                                            {contact.topic_label ?? '—'}
                                        </Detail>
                                        <Detail
                                            icon={Calendar}
                                            label="Received"
                                        >
                                            {formatContactDate(
                                                contact.created_at,
                                            )}
                                        </Detail>
                                        <Detail icon={Globe} label="IP address">
                                            {contact.ip_address ?? '—'}
                                        </Detail>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="gap-2 rounded-2xl shadow-sm">
                        <CardHeader className="pb-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                                    <MessageSquare className="h-4 w-4" />
                                </div>
                                <CardTitle className="text-base font-semibold">
                                    Message
                                </CardTitle>
                            </div>
                        </CardHeader>
                        <Separator />
                        <CardContent className="pt-5">
                            <p className="rounded-xl border border-gray-100 bg-gray-50 p-5 text-sm leading-relaxed whitespace-pre-line text-gray-700">
                                {contact.message}
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <ConfirmModal
                show={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onOk={handleDelete}
                confirmLoading={deleting}
                messages={{
                    pending: {
                        title: 'Delete Contact Message',
                        description: `Are you sure you want to delete the message from ${contact.name}? This action cannot be undone.`,
                    },
                }}
            />
        </>
    );
}

AdminContactsShow.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
