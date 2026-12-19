import { useForm } from '@inertiajs/react';
import type React from 'react';
import { useEffect } from 'react';
import { toast } from 'sonner';

import { Button } from '@/Core/Shared/components/button';
import { Sheet, SheetContent, SheetFooter } from '@/Core/Shared/components/sheet';

import type { Permission } from '../../types/permissions/permission';
import type { GuardOption, PermissionEditFormData } from '../../types/permissions/permission-form';
import { SelectField, TextField } from './fields';

interface PermissionEditFormProps {
    /** Null when no row is selected for editing. The modal stays mounted regardless, so Radix can run its close transition instead of being yanked out of the tree mid-animation. */
    permission: Permission | null;
    /** Called whenever the sheet closes, whether cancelled or after a successful update — lets the caller clear its "currently editing" selection. */
    onClose?: () => void;
    guards: GuardOption[];
}

const EMPTY_FORM_DATA: PermissionEditFormData = {
    name: '',
    guard_name: '',
};

export function PermissionEditForm({ permission, onClose, guards }: PermissionEditFormProps) {
    const open = permission !== null;

    const { data, setData, put, processing, errors, clearErrors } =
        useForm<PermissionEditFormData>(EMPTY_FORM_DATA);

    // Re-populates the form whenever a different row is selected for editing.
    useEffect(() => {
        if (!permission) {
            return;
        }

        setData({
            name: permission.name ?? '',
            guard_name: permission.guard_name ?? guards[0]?.value ?? 'web',
        });
        clearErrors();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [permission?.id]);

    const handleOpenChange = (next: boolean) => {
        if (!next) {
            onClose?.();
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!permission) {
            return;
        }

        put(`/admin/permissions/${permission.id}`, {
            onSuccess: () => {
                toast.success('Permission updated successfully');
                clearErrors();
                onClose?.();
            },
            onError: () => toast.error('Failed to update permission'),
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
                    id="permission-edit-form"
                    onSubmit={handleSubmit}
                    className="flex-1 overflow-y-auto p-4"
                >
                    <TextField
                        id="name"
                        label="Name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        error={errors.name}
                        placeholder="e.g. product.view"
                        autoFocus
                    />

                    <div className="mt-4">
                        <SelectField
                            id="guard_name"
                            label="Guard Name"
                            data={guards}
                            value={data.guard_name}
                            onChange={(value) => setData('guard_name', value)}
                            placeholder="Select a guard"
                            error={errors.guard_name}
                        />
                    </div>
                </form>

                <SheetFooter className="flex-row justify-end border-t">
                    <Button
                        type="submit"
                        form="permission-edit-form"
                        disabled={processing}
                        className="min-w-28"
                    >
                        {processing ? 'Saving...' : 'Update Permission'}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}