import { PlusIcon } from '@heroicons/react/24/outline';
import { useForm } from '@inertiajs/react';
import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';

import { Button as AdminButton } from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import { Button } from '@/Core/Shared/components/button';
import {
    Sheet,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/Core/Shared/components/sheet';

import type {
    Testimonial,
    TestimonialFormData,
    TestimonialStatus,
} from '../../types/testimonials/testimonial';
import {
    FileField,
    NumberField,
    SelectField,
    TextareaField,
    TextField,
} from '../sliders/fields';
import type { SelectFieldOption } from '../sliders/fields';

const STATUS_OPTIONS: SelectFieldOption[] = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
];

const RATING_OPTIONS: SelectFieldOption[] = [
    { value: '', label: 'No rating' },
    { value: '5', label: '5 - Excellent' },
    { value: '4', label: '4 - Very good' },
    { value: '3', label: '3 - Good' },
    { value: '2', label: '2 - Fair' },
    { value: '1', label: '1 - Poor' },
];

const EMPTY_FORM_DATA: TestimonialFormData = {
    name: '',
    designation: '',
    company: '',
    photo: null,
    message: '',
    rating: '5',
    sort_order: '0',
    status: 'active',
    is_archive: false,
};

function toFormData(testimonial: Testimonial): TestimonialFormData {
    return {
        name: testimonial.name ?? '',
        designation: testimonial.designation ?? '',
        company: testimonial.company ?? '',
        photo: null,
        message: testimonial.message ?? '',
        rating: testimonial.rating ? String(testimonial.rating) : '',
        sort_order: String(testimonial.sort_order ?? 0),
        status: testimonial.status ?? 'active',
        is_archive: testimonial.is_archive ?? false,
    };
}

type TestimonialFormProps =
    | {
          mode: 'create';
          /** Opens the sheet on mount, for the dedicated /create route. */
          defaultOpen?: boolean;
          /** Hides the "Create Testimonial" trigger button. */
          showTrigger?: boolean;
          onClose?: () => void;
      }
    | {
          mode: 'edit';
          /** Null when no row is being edited; the sheet stays mounted so it can animate closed. */
          testimonial: Testimonial | null;
          onClose?: () => void;
      };

/** Side-sheet form shared by testimonial create and edit. */
export function TestimonialForm(props: TestimonialFormProps) {
    const isEdit = props.mode === 'edit';
    const testimonial = isEdit ? props.testimonial : null;
    const [createOpen, setCreateOpen] = useState(
        props.mode === 'create' ? (props.defaultOpen ?? false) : false,
    );
    const open = isEdit ? testimonial !== null : createOpen;
    const { can } = usePermission();

    const form = useForm<TestimonialFormData>(EMPTY_FORM_DATA);
    const { data, setData, post, processing, clearErrors, reset, transform } =
        form;

    const photoPreview = useMemo(
        () => (data.photo ? URL.createObjectURL(data.photo) : null),
        [data.photo],
    );

    useEffect(() => {
        return () => {
            if (photoPreview) {
                URL.revokeObjectURL(photoPreview);
            }
        };
    }, [photoPreview]);

    // Re-populates the form whenever a different row is selected for editing.
    useEffect(() => {
        if (!testimonial) {
            return;
        }

        setData(toFormData(testimonial));
        clearErrors();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [testimonial?.id]);

    const setField = <K extends keyof TestimonialFormData>(
        field: K,
        value: TestimonialFormData[K],
    ) => {
        setData(field, value as never);
        clearErrors(field);
    };

    const handleOpenChange = (next: boolean) => {
        if (!isEdit) {
            setCreateOpen(next);
        }

        if (next) {
            reset();
            clearErrors();
        } else {
            props.onClose?.();
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const label = isEdit ? 'updated' : 'created';
        const options = {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                toast.success(`Testimonial ${label} successfully`);
                handleOpenChange(false);
            },
            onError: () =>
                toast.error(
                    `Failed to ${isEdit ? 'update' : 'create'} testimonial`,
                ),
        };

        if (isEdit && testimonial) {
            // Multipart PUT is not parsed by PHP, so spoof the method on a POST.
            transform((formData) => ({ ...formData, _method: 'put' }));
            post(`/admin/cms/testimonials/${testimonial.id}`, options);

            return;
        }

        transform((formData) => formData);
        post('/admin/cms/testimonials', options);
    };

    const existingPhoto = testimonial?.photo ?? null;

    return (
        <Sheet open={open} onOpenChange={handleOpenChange}>
            {props.mode === 'create' &&
                (props.showTrigger ?? true) &&
                can('cms.testimonial.create') && (
                    <SheetTrigger asChild>
                        <AdminButton
                            className="h-8 space-x-1.5 rounded-md px-3 text-xs"
                            color="primary"
                        >
                            <PlusIcon className="size-4" />
                            <span>Create Testimonial</span>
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
                <SheetHeader className="border-b p-4">
                    <SheetTitle>
                        {isEdit ? 'Edit Testimonial' : 'Create Testimonial'}
                    </SheetTitle>
                </SheetHeader>

                <form
                    id="testimonial-form"
                    onSubmit={handleSubmit}
                    className="flex-1 space-y-4 overflow-y-auto p-4"
                >
                    <TextField
                        id="name"
                        label="Name *"
                        value={data.name}
                        onChange={(e) => setField('name', e.target.value)}
                        placeholder="e.g. Rahim Uddin"
                        maxLength={255}
                        error={form.errors.name}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                        <TextField
                            id="designation"
                            label="Designation"
                            value={data.designation}
                            onChange={(e) =>
                                setField('designation', e.target.value)
                            }
                            placeholder="e.g. Managing Director"
                            maxLength={255}
                            error={form.errors.designation}
                        />
                        <TextField
                            id="company"
                            label="Company"
                            value={data.company}
                            onChange={(e) =>
                                setField('company', e.target.value)
                            }
                            maxLength={255}
                            error={form.errors.company}
                        />
                    </div>

                    <TextareaField
                        id="message"
                        label="Message *"
                        value={data.message}
                        onChange={(e) => setField('message', e.target.value)}
                        rows={5}
                        maxLength={5000}
                        placeholder="What the client said..."
                        error={form.errors.message}
                    />

                    <FileField
                        id="photo"
                        label="Photo"
                        preview={photoPreview ?? existingPhoto}
                        error={form.errors.photo}
                        onChange={(file) => setField('photo', file)}
                    />

                    <div className="grid gap-4 sm:grid-cols-3">
                        <SelectField
                            id="rating"
                            label="Rating"
                            data={RATING_OPTIONS}
                            value={data.rating}
                            onChange={(value) => setField('rating', value)}
                            error={form.errors.rating}
                        />
                        <SelectField
                            id="status"
                            label="Status *"
                            data={STATUS_OPTIONS}
                            value={data.status}
                            onChange={(value) =>
                                setField('status', value as TestimonialStatus)
                            }
                            error={form.errors.status}
                        />
                        <NumberField
                            id="sort_order"
                            label="Sort Order"
                            value={data.sort_order}
                            onChange={(e) =>
                                setField('sort_order', e.target.value)
                            }
                            error={form.errors.sort_order}
                        />
                    </div>

                    <div className="flex items-center">
                        <input
                            id="is_archive"
                            type="checkbox"
                            checked={data.is_archive}
                            onChange={(e) =>
                                setField('is_archive', e.target.checked)
                            }
                            className="size-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <label
                            htmlFor="is_archive"
                            className="ml-2 text-sm text-gray-800"
                        >
                            Archive
                        </label>
                    </div>
                </form>

                <SheetFooter className="flex-row justify-end border-t">
                    <Button
                        type="submit"
                        form="testimonial-form"
                        disabled={processing}
                        className="min-w-28 cursor-pointer"
                    >
                        {processing
                            ? 'Saving...'
                            : isEdit
                              ? 'Update Testimonial'
                              : 'Create Testimonial'}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
