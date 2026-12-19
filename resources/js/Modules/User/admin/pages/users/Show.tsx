import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Ban,
    CheckCircle2,
    Contact,
    Edit,
    MapPin,
    Pencil,
    ShieldCheck,
    UserRound,
    XCircle,
} from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';

import { usePermission } from '@/Core/Admin/composables/usePermission';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from '@/Core/Shared/components/avatar';
import { Button } from '@/Core/Shared/components/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/Core/Shared/components/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/Core/Shared/components/dialog';
import { Separator } from '@/Core/Shared/components/separator';
import { Textarea } from '@/Core/Shared/components/textarea';
import { useInitials } from '@/Core/Shared/composables/useInitials';
import type { UserProfile } from '@/Modules/User/admin';
import type { UserEditStepKey } from '../../types/users/user-form';

interface AdminUsersShowProps {
    user: UserProfile;
}

const STATUS_CFG: Record<
    'active' | 'archived',
    { badge: string; dot: string }
> = {
    active: {
        badge: 'border-emerald-200 bg-emerald-50 text-emerald-700',
        dot: 'bg-emerald-500',
    },
    archived: {
        badge: 'border-red-200 bg-red-50 text-red-700',
        dot: 'bg-red-400',
    },
};

const TYPE_CFG: Record<string, string> = {
    customer: 'border-blue-200 bg-blue-50 text-blue-700',
    company: 'border-purple-200 bg-purple-50 text-purple-700',
    vendor: 'border-orange-200 bg-orange-50 text-orange-700',
    core: 'border-gray-200 bg-gray-50 text-gray-600',
};

type StatusAction = 'activate' | 'deactivate' | 'suspend';

const STATUS_ACTIONS: Record<
    StatusAction,
    {
        label: string;
        pastTense: string;
        icon: React.ElementType;
        buttonCls: string;
        /** Deactivate/suspend require a reason; activate is a plain confirmation. */
        requiresRemarks: boolean;
    }
> = {
    activate: {
        label: 'Activate',
        pastTense: 'activated',
        icon: CheckCircle2,
        buttonCls: 'bg-success text-white shadow-xs hover:bg-success/90',
        requiresRemarks: false,
    },
    deactivate: {
        label: 'Deactivate',
        pastTense: 'deactivated',
        icon: XCircle,
        buttonCls: 'bg-red-600 text-white hover:bg-red-700',
        requiresRemarks: true,
    },
    suspend: {
        label: 'Suspend',
        pastTense: 'suspended',
        icon: Ban,
        buttonCls: 'bg-red-600 text-white hover:bg-red-700',
        requiresRemarks: true,
    },
};

/** Which status actions apply to a user in each status — same as the Company Users list's action column. */
const STATUS_AVAILABLE_ACTIONS: Record<string, StatusAction[]> = {
    '': ['activate', 'suspend'],
    pending: ['activate', 'suspend'],
    inactive: ['activate'],
    active: ['deactivate'],
    suspended: ['deactivate'],
};

/** Safely format an ISO date string; returns fallback if null/invalid */
function formatDate(value: string | null | undefined, fallback = '—'): string {
    if (!value) {
        return fallback;
    }

    const d = new Date(value);

    return isNaN(d.getTime()) ? fallback : d.toLocaleDateString();
}

/** Display a nullable value, falling back to an em dash */
function display(value: string | null | undefined, fallback = '—'): string {
    return value || fallback;
}

/** Label/value pair used inside the info grids */
function Field({ label, value }: { label: string; value: React.ReactNode }) {
    return (
        <div>
            <p className="text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
                {label}
            </p>
            <div className="mt-1 text-sm font-medium text-gray-800">
                {value}
            </div>
        </div>
    );
}

/**
 * Section card header with icon + title + edit-pencil action.
 * stepKey deep-links into the matching step of the Edit User stepper
 * (see useUserEditForm.ts), so editing a section jumps straight to it.
 */
function SectionHead({
    icon: Icon,
    iconCls,
    title,
    userId,
    stepKey,
}: {
    icon: React.ElementType;
    iconCls: string;
    title: string;
    userId: number;
    stepKey: UserEditStepKey;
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
            <Link href={`/admin/users/${userId}/edit?step=${stepKey}`}>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 cursor-pointer text-gray-500 hover:bg-primary-50 hover:text-primary-600"
                >
                    <Pencil className="h-4 w-4" />
                </Button>
            </Link>
        </div>
    );
}

export default function AdminUsersShow({ user }: AdminUsersShowProps) {
    const userType = user.user_type ?? 'core';

    /** Display name: prefer real name from users table, then designation, then fallback */
    const displayName =
        user.name || user.designation || `User #${user.user_id}`;
    const getInitials = useInitials();

    const statusCfg = user.is_archive ? STATUS_CFG.archived : STATUS_CFG.active;
    const statusLabel = user.is_archive
        ? 'Archived'
        : display(user.status, 'Active');
    const typeCfg = TYPE_CFG[userType] ?? TYPE_CFG.core;

    const { can } = usePermission();
    const { auth } = usePage().props;
    const [pendingAction, setPendingAction] = useState<StatusAction | null>(
        null,
    );
    const [remarks, setRemarks] = useState('');
    const [remarksError, setRemarksError] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);

    const canPerformAction: Record<StatusAction, boolean> = {
        activate: can('user.activate'),
        deactivate: can('user.deactivate'),
        suspend: can('user.suspend'),
    };
    // Status actions are offered to core users only.
    const availableActions =
        auth.user.type === 'core'
            ? (STATUS_AVAILABLE_ACTIONS[user.status ?? ''] ?? []).filter(
                  (action) => canPerformAction[action],
              )
            : [];

    const closeActionDialog = () => {
        setPendingAction(null);
        setRemarks('');
        setRemarksError(null);
    };

    const handleStatusAction = () => {
        if (!pendingAction) {
            return;
        }

        const config = STATUS_ACTIONS[pendingAction];
        const trimmedRemarks = remarks.trim();

        if (config.requiresRemarks && !trimmedRemarks) {
            setRemarksError('Remarks is required.');

            return;
        }

        setProcessing(true);

        router.post(
            `/admin/users/${user.user_id}/${pendingAction}`,
            config.requiresRemarks ? { remarks: trimmedRemarks } : {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(`User ${config.pastTense} successfully`);
                    closeActionDialog();
                },
                onError: (errors) => {
                    if (errors.remarks) {
                        setRemarksError(errors.remarks);

                        return;
                    }

                    toast.error(`Failed to ${pendingAction} user`);
                },
                onFinish: () => setProcessing(false),
            },
        );
    };

    return (
        <>
            <Head title={`User Profile`} />

            <div className="transition-content w-full pb-10">
                {/* ── Action bar ─────────────────────────────────────────── */}
                <div className="transition-content flex flex-wrap items-center justify-between gap-3 px-(--margin-x) pt-4">
                    <Button
                        variant="ghost"
                        onClick={() => router.visit('/admin/users')}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Users list
                    </Button>

                    <div className="flex flex-wrap items-center gap-2">
                        {availableActions.map((action) => {
                            const {
                                label,
                                icon: Icon,
                                buttonCls,
                            } = STATUS_ACTIONS[action];

                            return (
                                <Button
                                    key={action}
                                    onClick={() => setPendingAction(action)}
                                    className={`flex cursor-pointer items-center gap-1.5 ${buttonCls}`}
                                >
                                    <Icon className="h-3.5 w-3.5" />
                                    {label}
                                </Button>
                            );
                        })}
                        <Link href={`/admin/users/${user.id}/edit`}>
                            <Button className="flex cursor-pointer items-center gap-1.5 bg-primary-600 text-white hover:bg-primary-700">
                                <Edit className="h-3.5 w-3.5" />
                                Edit
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="transition-content space-y-6 px-(--margin-x) pt-5">
                    {/* ── Header ─────────────────────────────────────────── */}
                    <Card className="overflow-hidden rounded-2xl shadow-sm">
                        <CardContent className="p-5">
                            <div className="flex items-start gap-2">
                                <Avatar className="h-48 w-48 shrink-0 ring-4 ring-primary-400/70 ring-offset-2 ring-offset-background">
                                    {user.photo && (
                                        <AvatarImage
                                            src={user.photo}
                                            alt={`${displayName} photo`}
                                        />
                                    )}
                                    <AvatarFallback className="bg-primary-100 text-2xl font-semibold text-primary-700">
                                        {getInitials(displayName)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="min-w-0">
                                    <h1 className="text-xl leading-snug font-bold text-gray-900">
                                        {displayName}
                                    </h1>
                                    {user.designation && (
                                        <p className="mt-1 text-sm text-gray-500">
                                            {user.designation}
                                        </p>
                                    )}
                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${statusCfg.badge}`}
                                        >
                                            <span
                                                className={`h-1.5 w-1.5 rounded-full ${statusCfg.dot}`}
                                            />
                                            {statusLabel}
                                        </span>
                                        <span
                                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${typeCfg}`}
                                        >
                                            {userType}
                                        </span>
                                        {user.roles.map((role) => (
                                            <span
                                                key={role}
                                                className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-xs font-semibold text-gray-600 capitalize"
                                            >
                                                {role}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <Separator className="my-6" />

                            <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
                                <Field
                                    label="User Type"
                                    value={
                                        <span className="capitalize">
                                            {display(user.user_type)}
                                        </span>
                                    }
                                />
                                <Field
                                    label="Phone Number"
                                    value={display(user.phone)}
                                />
                                <Field
                                    label="Email"
                                    value={display(user.email)}
                                />
                                <Field
                                    label="Last Login"
                                    value={formatDate(user.last_login_at)}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Sections mirror the Edit User stepper — each pencil deep-links to that step */}
                    <div className="grid gap-6 lg:grid-cols-2">
                        <Card className="rounded-2xl shadow-sm">
                            <CardHeader className="pb-4">
                                <SectionHead
                                    icon={UserRound}
                                    iconCls="bg-indigo-100 text-indigo-600"
                                    title="Account Information"
                                    userId={user.id}
                                    stepKey="account"
                                />
                            </CardHeader>
                            <Separator />
                            <CardContent className="grid grid-cols-1 gap-x-8 gap-y-5 pt-5 sm:grid-cols-2">
                                <Field
                                    label="Name"
                                    value={display(user.name)}
                                />
                                <Field
                                    label="Account Type"
                                    value={
                                        <span className="capitalize">
                                            {display(user.user_type)}
                                        </span>
                                    }
                                />
                                <Field
                                    label="Email"
                                    value={display(user.email)}
                                />
                                <Field
                                    label="Phone"
                                    value={display(user.phone)}
                                />
                                <Field
                                    label="Last Login IP"
                                    value={
                                        <span className="font-mono">
                                            {display(user.last_login_ip)}
                                        </span>
                                    }
                                />
                                <Field
                                    label="Created"
                                    value={formatDate(user.created_at)}
                                />
                                {user.deleted_at && (
                                    <Field
                                        label="Deleted"
                                        value={
                                            <span className="text-red-600">
                                                {formatDate(user.deleted_at)}
                                            </span>
                                        }
                                    />
                                )}
                            </CardContent>
                        </Card>

                        <Card className="rounded-2xl shadow-sm">
                            <CardHeader className="pb-4">
                                <SectionHead
                                    icon={Contact}
                                    iconCls="bg-purple-100 text-purple-600"
                                    title="Profile Information"
                                    userId={user.id}
                                    stepKey="profile"
                                />
                            </CardHeader>
                            <Separator />
                            <CardContent className="grid grid-cols-1 gap-x-8 gap-y-5 pt-5 sm:grid-cols-2">
                                <Field
                                    label="Designation"
                                    value={display(user.designation)}
                                />
                                <Field
                                    label="Code"
                                    value={display(user.code)}
                                />
                                <Field
                                    label="Alternative Email"
                                    value={display(user.alternative_email)}
                                />
                                <Field
                                    label="Alternative Phone"
                                    value={display(user.alternative_phone)}
                                />
                                <Field
                                    label="Date of Birth"
                                    value={formatDate(user.dob)}
                                />
                                <Field
                                    label="Blood Group"
                                    value={display(user.blood_group)}
                                />
                            </CardContent>
                        </Card>

                        <Card className="rounded-2xl shadow-sm">
                            <CardHeader className="pb-4">
                                <SectionHead
                                    icon={ShieldCheck}
                                    iconCls="bg-emerald-100 text-emerald-600"
                                    title="Identity & Compliance"
                                    userId={user.id}
                                    stepKey="identity"
                                />
                            </CardHeader>
                            <Separator />
                            <CardContent className="grid grid-cols-1 gap-x-8 gap-y-5 pt-5 sm:grid-cols-2">
                                <Field
                                    label="National ID"
                                    value={display(user.nid)}
                                />
                                <Field
                                    label="Passport No."
                                    value={display(user.passport)}
                                />
                                <Field
                                    label="Birth Certificate"
                                    value={display(user.birth_certificate)}
                                />
                                <Field
                                    label="Tax ID (TIN)"
                                    value={display(user.tin)}
                                />
                            </CardContent>
                        </Card>

                        <Card className="rounded-2xl shadow-sm">
                            <CardHeader className="pb-4">
                                <SectionHead
                                    icon={MapPin}
                                    iconCls="bg-electric-100 text-electric-600"
                                    title="Address Information"
                                    userId={user.id}
                                    stepKey="address"
                                />
                            </CardHeader>
                            <Separator />
                            <CardContent className="grid grid-cols-1 gap-x-8 gap-y-5 pt-5 sm:grid-cols-2">
                                <Field
                                    label="Address"
                                    value={display(user.address)}
                                />
                                <Field
                                    label="Area"
                                    value={display(user.area)}
                                />
                                <Field
                                    label="City"
                                    value={display(user.city)}
                                />
                                <Field
                                    label="Division"
                                    value={display(user.division)}
                                />
                                <Field
                                    label="Zone"
                                    value={display(user.zone)}
                                />
                                <Field
                                    label="Country"
                                    value={display(user.country)}
                                />
                                <Field
                                    label="Post Code"
                                    value={display(user.post_code)}
                                />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            <Dialog
                open={pendingAction !== null}
                onOpenChange={(open) => {
                    if (!open && !processing) {
                        closeActionDialog();
                    }
                }}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {pendingAction
                                ? `${STATUS_ACTIONS[pendingAction].label} User`
                                : ''}
                        </DialogTitle>
                        <DialogDescription>
                            {pendingAction &&
                            STATUS_ACTIONS[pendingAction].requiresRemarks
                                ? `Provide a reason to ${pendingAction} ${displayName}.`
                                : `Are you sure you want to ${pendingAction ?? 'update'} ${displayName}?`}
                        </DialogDescription>
                    </DialogHeader>
                    {pendingAction &&
                        STATUS_ACTIONS[pendingAction].requiresRemarks && (
                            <div>
                                <Textarea
                                    value={remarks}
                                    onChange={(e) => {
                                        setRemarks(e.target.value);
                                        setRemarksError(null);
                                    }}
                                    placeholder={`Reason for ${pendingAction}...`}
                                    rows={4}
                                />
                                {remarksError && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {remarksError}
                                    </p>
                                )}
                            </div>
                        )}
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={closeActionDialog}
                            disabled={processing}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleStatusAction}
                            disabled={processing}
                            className={
                                pendingAction
                                    ? STATUS_ACTIONS[pendingAction].buttonCls
                                    : undefined
                            }
                        >
                            {processing
                                ? 'Processing...'
                                : pendingAction
                                  ? STATUS_ACTIONS[pendingAction].label
                                  : ''}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

AdminUsersShow.layout = (page: React.ReactNode): React.ReactNode => (
    <AdminLayout>{page}</AdminLayout>
);
