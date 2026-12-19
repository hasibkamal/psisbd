import { Form, Head } from '@inertiajs/react';
// import { ShieldCheck } from 'lucide-react';
import { useRef } from 'react';
// import { useEffect, useRef, useState } from 'react';
import SecurityController from '@/actions/App/Modules/Auth/Controllers/Admin/SecurityController';
import { Button } from '@/Core/Shared/components/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/Core/Shared/components/card';
// import Heading from '@/Core/Shared/components/heading';
import InputError from '@/Core/Shared/components/input-error';
import { Label } from '@/Core/Shared/components/label';
import PasswordInput from '@/Core/Shared/components/password-input';
// import TwoFactorRecoveryCodes from '@/Core/Shared/components/two-factor-recovery-codes';
// import TwoFactorSetupModal from '@/Core/Shared/components/two-factor-setup-modal';
// import { useTwoFactorAuth } from '@/Core/Shared/composables/useTwoFactorAuth';
import { edit } from '@/routes/security';
// import { disable, enable } from '@/routes/two-factor';

// type Props = {
//     canManageTwoFactor?: boolean;
//     requiresConfirmation?: boolean;
//     twoFactorEnabled?: boolean;
// };

export default function AdminSecurityEdit() {
    // export default function AdminSecurityEdit({
    //     canManageTwoFactor = false,
    //     requiresConfirmation = false,
    //     twoFactorEnabled = false,
    // }: Props) {
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    // const {
    //     qrCodeSvg,
    //     hasSetupData,
    //     manualSetupKey,
    //     clearSetupData,
    //     clearTwoFactorAuthData,
    //     fetchSetupData,
    //     recoveryCodesList,
    //     fetchRecoveryCodes,
    //     errors,
    // } = useTwoFactorAuth();
    // const [showSetupModal, setShowSetupModal] = useState<boolean>(false);
    // const prevTwoFactorEnabled = useRef(twoFactorEnabled);

    // useEffect(() => {
    //     if (prevTwoFactorEnabled.current && !twoFactorEnabled) {
    //         clearTwoFactorAuthData();
    //     }

    //     prevTwoFactorEnabled.current = twoFactorEnabled;
    // }, [twoFactorEnabled, clearTwoFactorAuthData]);

    return (
        <>
            <Head title="Security settings" />

            <div className="transition-content w-full pb-5">
                <div className="flex h-full w-full flex-col">
                    <div className="transition-content flex items-center justify-between space-x-4 px-(--margin-x) pt-4">
                        <div className="min-w-0">
                            <h1 className="truncate text-xl font-medium tracking-wide text-gray-800">
                                Security settings
                            </h1>
                        </div>
                    </div>

                    <div className="transition-content flex grow flex-col space-y-5 px-(--margin-x) pt-4">
                        <Card className="rounded-2xl shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-base">
                                    Update password
                                </CardTitle>
                                <CardDescription>
                                    Ensure your account is using a long, random
                                    password to stay secure
                                </CardDescription>
                            </CardHeader>

                            <Form
                                {...SecurityController.update.form()}
                                options={{ preserveScroll: true }}
                                resetOnError={[
                                    'password',
                                    'password_confirmation',
                                    'current_password',
                                ]}
                                resetOnSuccess
                                onError={(errors) => {
                                    if (errors.password) {
                                        passwordInput.current?.focus();
                                    }

                                    if (errors.current_password) {
                                        currentPasswordInput.current?.focus();
                                    }
                                }}
                            >
                                {({ errors, processing }) => (
                                    <>
                                        <CardContent className="grid gap-x-6 gap-y-5 border-t pt-6 sm:grid-cols-2 lg:grid-cols-3">
                                            <div className="grid content-start gap-2">
                                                <Label htmlFor="current_password">
                                                    Current password
                                                </Label>
                                                <PasswordInput
                                                    id="current_password"
                                                    ref={currentPasswordInput}
                                                    name="current_password"
                                                    autoComplete="current-password"
                                                    placeholder="Current password"
                                                />
                                                <InputError
                                                    message={
                                                        errors.current_password
                                                    }
                                                />
                                            </div>

                                            <div className="grid content-start gap-2">
                                                <Label htmlFor="password">
                                                    New password
                                                </Label>
                                                <PasswordInput
                                                    id="password"
                                                    ref={passwordInput}
                                                    name="password"
                                                    autoComplete="new-password"
                                                    placeholder="New password"
                                                />
                                                <InputError
                                                    message={errors.password}
                                                />
                                            </div>

                                            <div className="grid content-start gap-2">
                                                <Label htmlFor="password_confirmation">
                                                    Confirm password
                                                </Label>
                                                <PasswordInput
                                                    id="password_confirmation"
                                                    name="password_confirmation"
                                                    autoComplete="new-password"
                                                    placeholder="Confirm password"
                                                />
                                                <InputError
                                                    message={
                                                        errors.password_confirmation
                                                    }
                                                />
                                            </div>
                                        </CardContent>

                                        <CardFooter className="mt-6 justify-end border-t pt-6">
                                            <Button
                                                disabled={processing}
                                                data-test="update-password-button"
                                                className="min-w-28"
                                            >
                                                Save password
                                            </Button>
                                        </CardFooter>
                                    </>
                                )}
                            </Form>
                        </Card>

                        {/* Two-factor authentication is disabled for now.
                        {canManageTwoFactor && (
                            <div className="space-y-6">
                                <Heading
                                    variant="small"
                                    title="Two-factor authentication"
                                    description="Manage your two-factor authentication settings"
                                />
                                {twoFactorEnabled ? (
                                    <div className="flex flex-col items-start justify-start space-y-4">
                                        <p className="text-sm text-muted-foreground">
                                            You will be prompted for a secure,
                                            random pin during login, which you
                                            can retrieve from the TOTP-supported
                                            application on your phone.
                                        </p>

                                        <div className="relative inline">
                                            <Form {...disable.form()}>
                                                {({ processing }) => (
                                                    <Button
                                                        variant="destructive"
                                                        type="submit"
                                                        disabled={processing}
                                                    >
                                                        Disable 2FA
                                                    </Button>
                                                )}
                                            </Form>
                                        </div>

                                        <TwoFactorRecoveryCodes
                                            recoveryCodesList={
                                                recoveryCodesList
                                            }
                                            fetchRecoveryCodes={
                                                fetchRecoveryCodes
                                            }
                                            errors={errors}
                                        />
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-start justify-start space-y-4">
                                        <p className="text-sm text-muted-foreground">
                                            When you enable two-factor
                                            authentication, you will be prompted
                                            for a secure pin during login. This
                                            pin can be retrieved from a
                                            TOTP-supported application on your
                                            phone.
                                        </p>

                                        <div>
                                            {hasSetupData ? (
                                                <Button
                                                    onClick={() =>
                                                        setShowSetupModal(true)
                                                    }
                                                >
                                                    <ShieldCheck />
                                                    Continue setup
                                                </Button>
                                            ) : (
                                                <Form
                                                    {...enable.form()}
                                                    onSuccess={() =>
                                                        setShowSetupModal(true)
                                                    }
                                                >
                                                    {({ processing }) => (
                                                        <Button
                                                            type="submit"
                                                            disabled={
                                                                processing
                                                            }
                                                        >
                                                            Enable 2FA
                                                        </Button>
                                                    )}
                                                </Form>
                                            )}
                                        </div>
                                    </div>
                                )}

                                <TwoFactorSetupModal
                                    isOpen={showSetupModal}
                                    onClose={() => setShowSetupModal(false)}
                                    requiresConfirmation={requiresConfirmation}
                                    twoFactorEnabled={twoFactorEnabled}
                                    qrCodeSvg={qrCodeSvg}
                                    manualSetupKey={manualSetupKey}
                                    clearSetupData={clearSetupData}
                                    fetchSetupData={fetchSetupData}
                                    errors={errors}
                                />
                            </div>
                        )}
                        */}
                    </div>
                </div>
            </div>
        </>
    );
}

AdminSecurityEdit.layout = {
    breadcrumbs: [
        {
            title: 'Security settings',
            href: edit(),
        },
    ],
};
