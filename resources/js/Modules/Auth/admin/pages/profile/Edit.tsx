import { Form, Head, Link, usePage } from '@inertiajs/react';
import ProfileController from '@/actions/App/Modules/Auth/Controllers/Admin/ProfileController';
import { Badge } from '@/Core/Admin/components';
import type { ColorType } from '@/Core/Admin/utils/colors';
import { Button } from '@/Core/Shared/components/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/Core/Shared/components/card';
// import DeleteUser from '@/Core/Shared/components/delete-user';
import { Input } from '@/Core/Shared/components/input';
import InputError from '@/Core/Shared/components/input-error';
import { Label } from '@/Core/Shared/components/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Core/Shared/components/select';
import { Textarea } from '@/Core/Shared/components/textarea';
import { edit } from '@/routes/profile';
import { send } from '@/routes/verification';
import type { Role } from '../../types/roles/role';

const ROLE_TYPE_COLORS: Record<string, ColorType> = {
    core: 'error',
    company: 'info',
    customer: 'success',
    vendor: 'warning',
};

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

type ProfileDetails = {
    designation: string | null;
    alternative_email: string | null;
    alternative_phone: string | null;
    dob: string | null;
    blood_group: string | null;
    address: string | null;
    post_code: string | null;
};

export default function AdminProfileEdit({
    mustVerifyEmail,
    status,
    profile,
    roles,
}: {
    mustVerifyEmail: boolean;
    status?: string;
    profile: ProfileDetails | null;
    roles: Role[];
}) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Profile settings" />

            <div className="transition-content w-full pb-5">
                <div className="flex h-full w-full flex-col">
                    <div className="transition-content flex items-center justify-between space-x-4 px-(--margin-x) pt-4">
                        <div className="min-w-0">
                            <h1 className="truncate text-xl font-medium tracking-wide text-gray-800">
                                Profile settings
                            </h1>
                        </div>
                    </div>

                    <div className="transition-content flex grow flex-col space-y-5 px-(--margin-x) pt-4">
                        <Card className="rounded-2xl shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-base">
                                    Profile information
                                </CardTitle>
                                <CardDescription>
                                    Update your personal and contact details
                                </CardDescription>
                            </CardHeader>

                            <Form
                                {...ProfileController.update.form()}
                                options={{ preserveScroll: true }}
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <CardContent className="grid gap-x-6 gap-y-5 border-t pt-6 sm:grid-cols-2 lg:grid-cols-3">
                                            <div className="grid content-start gap-2">
                                                <Label htmlFor="name">
                                                    Name
                                                </Label>
                                                <Input
                                                    id="name"
                                                    defaultValue={
                                                        auth.user.name
                                                    }
                                                    name="name"
                                                    required
                                                    autoComplete="name"
                                                    placeholder="Full name"
                                                />
                                                <InputError
                                                    message={errors.name}
                                                />
                                            </div>

                                            <div className="grid content-start gap-2">
                                                <Label>Email address</Label>
                                                <p className="flex h-9 items-center truncate rounded-md bg-muted px-3 text-sm text-muted-foreground">
                                                    {auth.user.email}
                                                </p>
                                                {mustVerifyEmail &&
                                                    auth.user
                                                        .email_verified_at ===
                                                        null && (
                                                        <div className="text-xs text-muted-foreground">
                                                            Your email address
                                                            is unverified.{' '}
                                                            <Link
                                                                href={send()}
                                                                as="button"
                                                                className="text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current!"
                                                            >
                                                                Resend
                                                                verification
                                                                email.
                                                            </Link>
                                                            {status ===
                                                                'verification-link-sent' && (
                                                                <p className="mt-1 font-medium text-green-600">
                                                                    A new
                                                                    verification
                                                                    link has
                                                                    been sent to
                                                                    your email
                                                                    address.
                                                                </p>
                                                            )}
                                                        </div>
                                                    )}
                                            </div>

                                            <div className="grid content-start gap-2">
                                                <Label htmlFor="designation">
                                                    Designation
                                                </Label>
                                                <Input
                                                    id="designation"
                                                    type="text"
                                                    defaultValue={
                                                        profile?.designation ??
                                                        ''
                                                    }
                                                    name="designation"
                                                    placeholder="Designation"
                                                />
                                                <InputError
                                                    message={errors.designation}
                                                />
                                            </div>
                                            <div className="grid content-start gap-2">
                                                <Label htmlFor="alternative_email">
                                                    Alternative email
                                                </Label>
                                                <Input
                                                    id="alternative_email"
                                                    type="email"
                                                    defaultValue={
                                                        profile?.alternative_email ??
                                                        ''
                                                    }
                                                    name="alternative_email"
                                                    placeholder="Alternative email"
                                                />
                                                <InputError
                                                    message={
                                                        errors.alternative_email
                                                    }
                                                />
                                            </div>
                                            <div className="grid content-start gap-2">
                                                <Label htmlFor="alternative_phone">
                                                    Alternative phone
                                                </Label>
                                                <Input
                                                    id="alternative_phone"
                                                    type="tel"
                                                    defaultValue={
                                                        profile?.alternative_phone ??
                                                        ''
                                                    }
                                                    name="alternative_phone"
                                                    placeholder="Alternative phone"
                                                />
                                                <InputError
                                                    message={
                                                        errors.alternative_phone
                                                    }
                                                />
                                            </div>
                                            <div className="grid content-start gap-2">
                                                <Label htmlFor="dob">
                                                    Date of birth
                                                </Label>
                                                <Input
                                                    id="dob"
                                                    type="date"
                                                    defaultValue={
                                                        profile?.dob ?? ''
                                                    }
                                                    name="dob"
                                                />
                                                <InputError
                                                    message={errors.dob}
                                                />
                                            </div>

                                            <div className="grid content-start gap-2">
                                                <Label htmlFor="blood_group">
                                                    Blood group
                                                </Label>
                                                <Select
                                                    name="blood_group"
                                                    defaultValue={
                                                        profile?.blood_group ??
                                                        undefined
                                                    }
                                                >
                                                    <SelectTrigger
                                                        id="blood_group"
                                                        className="w-full"
                                                    >
                                                        <SelectValue placeholder="Select blood group" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {BLOOD_GROUPS.map(
                                                            (bloodGroup) => (
                                                                <SelectItem
                                                                    key={
                                                                        bloodGroup
                                                                    }
                                                                    value={
                                                                        bloodGroup
                                                                    }
                                                                >
                                                                    {bloodGroup}
                                                                </SelectItem>
                                                            ),
                                                        )}
                                                    </SelectContent>
                                                </Select>
                                                <InputError
                                                    message={errors.blood_group}
                                                />
                                            </div>

                                            <div className="grid content-start gap-2">
                                                <Label htmlFor="post_code">
                                                    Post code
                                                </Label>
                                                <Input
                                                    id="post_code"
                                                    type="text"
                                                    defaultValue={
                                                        profile?.post_code ?? ''
                                                    }
                                                    name="post_code"
                                                    placeholder="Post code"
                                                />
                                                <InputError
                                                    message={errors.post_code}
                                                />
                                            </div>

                                            <div className="grid content-start gap-2 sm:col-span-2 lg:col-span-3">
                                                <Label htmlFor="address">
                                                    Address
                                                </Label>
                                                <Textarea
                                                    id="address"
                                                    defaultValue={
                                                        profile?.address ?? ''
                                                    }
                                                    name="address"
                                                    placeholder="Address"
                                                />
                                                <InputError
                                                    message={errors.address}
                                                />
                                            </div>
                                        </CardContent>

                                        <CardFooter className="mt-6 justify-end border-t pt-6">
                                            <Button
                                                disabled={processing}
                                                data-test="update-profile-button"
                                                className="min-w-28"
                                            >
                                                Save changes
                                            </Button>
                                        </CardFooter>
                                    </>
                                )}
                            </Form>
                        </Card>

                        <Card className="rounded-2xl shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-base">
                                    Roles
                                </CardTitle>
                                <CardDescription>
                                    Roles assigned to your account
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {roles.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {roles.map((role) => (
                                            <Badge
                                                key={role.id}
                                                color={
                                                    ROLE_TYPE_COLORS[
                                                        role.type
                                                    ] ?? 'neutral'
                                                }
                                                variant="outlined"
                                            >
                                                {role.name}
                                            </Badge>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">
                                        No roles assigned.
                                    </p>
                                )}
                            </CardContent>
                        </Card>

                        {/* <DeleteUser /> */}
                    </div>
                </div>
            </div>
        </>
    );
}

AdminProfileEdit.layout = {
    breadcrumbs: [
        {
            title: 'Profile settings',
            href: edit(),
        },
    ],
};
