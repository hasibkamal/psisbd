import { useForm } from '@inertiajs/react';
import type React from 'react';
import { useEffect, useMemo } from 'react';
import { toast } from 'sonner';

import { Badge } from '@/Core/Admin/components';
import type { ColorType } from '@/Core/Admin/utils/colors';
import { Button } from '@/Core/Shared/components/button';
import { Checkbox } from '@/Core/Shared/components/checkbox';
import {
    Sheet,
    SheetContent,
    SheetFooter,
} from '@/Core/Shared/components/sheet';

import type { Role, UserWithRoles } from '../../types/user-roles/user';

interface UserRoleEditFormProps {
    /** Null when no row is selected for editing. The sheet stays mounted regardless, so Radix can run its close transition instead of being yanked out of the tree mid-animation. */
    user: UserWithRoles | null;
    /** Called whenever the sheet closes, whether cancelled or after a successful update — lets the caller clear its "currently editing" selection. */
    onClose?: () => void;
    roles: Role[];
}

const TYPE_COLORS: Record<string, ColorType> = {
    core: 'error',
    company: 'info',
    customer: 'success',
    vendor: 'warning',
};

export function UserRoleEditForm({
    user,
    onClose,
    roles,
}: UserRoleEditFormProps) {
    const open = user !== null;

    const { data, setData, put, processing, errors, clearErrors } = useForm<{
        roles: string[];
    }>({
        roles: [],
    });

    // Re-populates the form whenever a different row is selected for editing.
    useEffect(() => {
        if (!user) {
            return;
        }

        setData(
            'roles',
            user.roles.map((role) => role.name),
        );
        clearErrors();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user?.id]);

    // A role can only ever be assigned to a user of the matching type — the
    // `roles` prop carries every type the acting user is allowed to hand out
    // (all of them, for a Super Admin/Developer), so it's narrowed here to
    // just the type of the user currently being edited.
    const groupedRoles = useMemo(() => {
        const groups: Record<string, Role[]> = {};

        for (const role of roles) {
            if (user && role.type !== user.type) {
                continue;
            }

            groups[role.type] ??= [];
            groups[role.type].push(role);
        }

        return groups;
    }, [roles, user]);

    const toggleRole = (roleName: string, checked: boolean) => {
        setData(
            'roles',
            checked
                ? [...data.roles, roleName]
                : data.roles.filter((name) => name !== roleName),
        );
    };

    const handleOpenChange = (next: boolean) => {
        if (!next) {
            onClose?.();
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!user) {
            return;
        }

        put(`/admin/user-roles/${user.id}`, {
            onSuccess: () => {
                toast.success('Roles updated successfully');
                clearErrors();
                onClose?.();
            },
            onError: () => toast.error('Failed to update roles'),
        });
    };

    return (
        <Sheet open={open} onOpenChange={handleOpenChange}>
            <SheetContent
                side="right"
                className="z-70 w-full gap-0 sm:w-1/2 sm:max-w-none"
                overlayClassName="z-70 bg-black/40 backdrop-blur-md"
                closeButtonClassName="size-9 [&>svg]:size-5 hover:rounded-full hover:bg-gray-100"
                onCloseAutoFocus={(e) => e.preventDefault()}
            >
                <form
                    id="user-role-edit-form"
                    onSubmit={handleSubmit}
                    className="flex-1 overflow-y-auto p-4"
                >
                    {user && (
                        <div className="mb-4">
                            <h3 className="text-sm font-medium text-gray-800">
                                {user.name}
                            </h3>
                            <p className="text-xs text-gray-500">
                                {user.email}
                            </p>
                        </div>
                    )}

                    <div className="space-y-5">
                        {Object.entries(groupedRoles).map(
                            ([type, typeRoles]) => (
                                <div key={type} className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <h4 className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                                            {type}
                                        </h4>
                                        <Badge
                                            color={
                                                TYPE_COLORS[type] ?? 'neutral'
                                            }
                                            variant="outlined"
                                            className="capitalize"
                                        >
                                            {typeRoles.length}
                                        </Badge>
                                    </div>
                                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                        {typeRoles.map((role) => (
                                            <label
                                                key={role.id}
                                                className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 hover:border-gray-300"
                                            >
                                                <Checkbox
                                                    checked={data.roles.includes(
                                                        role.name,
                                                    )}
                                                    onCheckedChange={(
                                                        checked,
                                                    ) =>
                                                        toggleRole(
                                                            role.name,
                                                            checked as boolean,
                                                        )
                                                    }
                                                />
                                                <span className="text-sm text-gray-800">
                                                    {role.name}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ),
                        )}

                        {errors.roles && (
                            <p className="mt-1 text-xs text-error">
                                {errors.roles}
                            </p>
                        )}
                    </div>
                </form>

                <SheetFooter className="flex-row justify-end border-t">
                    <Button
                        type="submit"
                        form="user-role-edit-form"
                        disabled={processing}
                        className="min-w-28"
                    >
                        {processing ? 'Saving...' : 'Save Roles'}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
