import { PlusIcon } from '@heroicons/react/24/outline';
import { useForm } from '@inertiajs/react';
import type React from 'react';
import { useState } from 'react';
import { toast } from 'sonner';

import { Button as AdminButton } from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import { Button } from '@/Core/Shared/components/button';
import {
    Sheet,
    SheetContent,
    SheetFooter,
    SheetTrigger,
} from '@/Core/Shared/components/sheet';

import type {
    RoleCreateFormData,
    TypeOption,
} from '../../types/roles/role-form';
import { SelectField, TextField } from './fields';

interface RoleCreateFormProps {
    /** Opens the sheet immediately on mount, for routes dedicated to creating a role (e.g. /admin/roles/create) rather than a listing page with a trigger button. */
    defaultOpen?: boolean;
    /** Hides the "Create Role" trigger button, for callers that control opening via `defaultOpen` instead. */
    showTrigger?: boolean;
    /** Called whenever the sheet closes, whether cancelled or after a successful create — lets a dedicated create route navigate back to the listing. */
    onClose?: () => void;
    types: TypeOption[];
}

export function RoleCreateForm({
    defaultOpen = false,
    showTrigger = true,
    onClose,
    types,
}: RoleCreateFormProps) {
    const [open, setOpen] = useState(defaultOpen);
    const { can } = usePermission();

    const { data, setData, post, processing, errors, clearErrors, reset } =
        useForm<RoleCreateFormData>({
            name: '',
            type: types[0]?.value ?? '',
        });

    const handleOpenChange = (next: boolean) => {
        setOpen(next);

        if (next) {
            // Reset before the open transition plays, not after closing, so the sheet
            // never visibly flashes back to blank defaults while it's still sliding out.
            reset();
            clearErrors();
        } else {
            onClose?.();
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        post('/admin/roles', {
            onSuccess: () => {
                toast.success('Role created successfully');
                reset();
                clearErrors();
                handleOpenChange(false);
            },
            onError: () => toast.error('Failed to create role'),
        });
    };

    return (
        <Sheet open={open} onOpenChange={handleOpenChange}>
            {showTrigger && can('role.create') && (
                <SheetTrigger asChild>
                    <AdminButton
                        className="h-8 space-x-1.5 rounded-md px-3 text-xs"
                        color="primary"
                    >
                        <PlusIcon className="size-4" />
                        <span>Create Role</span>
                    </AdminButton>
                </SheetTrigger>
            )}

            <SheetContent
                side="right"
                className="z-70 w-full gap-0 sm:w-1/2 sm:max-w-none"
                overlayClassName="z-70 bg-black/40 backdrop-blur-md"
                closeButtonClassName="size-9 [&>svg]:size-5 hover:rounded-full hover:bg-gray-100"
                onCloseAutoFocus={(e) => e.preventDefault()}
            >
                <form
                    id="role-create-form"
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
                        form="role-create-form"
                        disabled={processing}
                        className="min-w-28"
                    >
                        {processing ? 'Saving...' : 'Create Role'}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
