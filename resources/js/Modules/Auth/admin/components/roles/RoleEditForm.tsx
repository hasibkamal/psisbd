import { useForm } from '@inertiajs/react';
import type React from 'react';
import { useEffect } from 'react';
import { toast } from 'sonner';

import { Button } from '@/Core/Shared/components/button';
import { Sheet, SheetContent, SheetFooter } from '@/Core/Shared/components/sheet';

import type { Role } from '../../types/roles/role';
import type { RoleEditFormData, TypeOption } from '../../types/roles/role-form';
import { SelectField, TextField } from './fields';

interface RoleEditFormProps {
    /** Null when no row is selected for editing. The modal stays mounted regardless, so Radix can run its close transition instead of being yanked out of the tree mid-animation. */
    role: Role | null;
    /** Called whenever the sheet closes, whether cancelled or after a successful update — lets the caller clear its "currently editing" selection. */
    onClose?: () => void;
    types: TypeOption[];
}

const EMPTY_FORM_DATA: RoleEditFormData = {
    name: '',
    type: '',
};

export function RoleEditForm({ role, onClose, types }: RoleEditFormProps) {
    const open = role !== null;

    const { data, setData, put, processing, errors, clearErrors } =
        useForm<RoleEditFormData>(EMPTY_FORM_DATA);

    // Re-populates the form whenever a different row is selected for editing.
    useEffect(() => {
        if (!role) {
            return;
        }

        setData({ name: role.name ?? '', type: role.type ?? types[0]?.value ?? '' });
        clearErrors();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [role?.id]);

    const handleOpenChange = (next: boolean) => {
        if (!next) {
            onClose?.();
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!role) {
            return;
        }

        put(`/admin/roles/${role.id}`, {
            onSuccess: () => {
                toast.success('Role updated successfully');
                clearErrors();
                onClose?.();
            },
            onError: () => toast.error('Failed to update role'),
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
                    id="role-edit-form"
                    onSubmit={handleSubmit}
                    className="flex-1 overflow-y-auto p-4"
                >
                    <TextField
                        id="name"
                        label="Name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        error={errors.name}
                        placeholder="e.g. Inventory Manager"
                        autoFocus
                    />

                    <div className="mt-4">
                        <SelectField
                            id="type"
                            label="Type"
                            data={types}
                            value={data.type}
                            onChange={(value) => setData('type', value)}
                            placeholder="Select a type"
                            error={errors.type}
                        />
                    </div>
                </form>

                <SheetFooter className="flex-row justify-end border-t">
                    <Button
                        type="submit"
                        form="role-edit-form"
                        disabled={processing}
                        className="min-w-28"
                    >
                        {processing ? 'Saving...' : 'Update Role'}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}