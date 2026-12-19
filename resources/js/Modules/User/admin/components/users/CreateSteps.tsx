import type { InertiaFormProps } from '@inertiajs/react';
import { useEffect, useMemo } from 'react';

import type { LocationsData, UserCreateFormData } from '@/Modules/User/admin';
import {
    DateField,
    Listbox,
    NumberField,
    TextareaField,
    TextField,
} from './fields';

const USER_TYPES = [
    { value: 'customer', label: 'Customer' },
    { value: 'company', label: 'Company' },
    { value: 'vendor', label: 'Vendor' },
    { value: 'core', label: 'Core' },
];

interface AccountInfoStepProps {
    form: InertiaFormProps<UserCreateFormData>;
}

export function AccountInfoStep({ form }: AccountInfoStepProps) {
    const { data, setData, errors } = form;

    const handleTypeChange = (value: string) => {
        setData('user_type', value as UserCreateFormData['user_type']);
    };

    return (
        <div className="mt-6 space-y-4">
            <Listbox
                id="user_type"
                label="User Type *"
                data={USER_TYPES}
                value={data.user_type}
                onChange={handleTypeChange}
                placeholder="Select type"
                error={errors.user_type}
            />

            <TextField
                id="name"
                label="Full Name *"
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
                error={errors.name}
                placeholder="John Doe"
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                    id="email"
                    type="email"
                    autoComplete="off"
                    label="Email *"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    placeholder="john@example.com"
                />
                <NumberField
                    id="phone"
                    mode="phone"
                    autoComplete="off"
                    label="Phone"
                    value={data.phone}
                    onChange={(e) => setData('phone', e.target.value)}
                    error={errors.phone}
                    placeholder="+8801XXXXXXXXX"
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    label="Password *"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    placeholder="••••••••"
                />
                <TextField
                    id="password_confirmation"
                    type="password"
                    autoComplete="new-password"
                    label="Confirm Password *"
                    value={data.password_confirmation}
                    onChange={(e) => setData('password_confirmation', e.target.value)}
                    error={errors.password_confirmation}
                    placeholder="••••••••"
                />
            </div>
        </div>
    );
}

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(
    (g) => ({ value: g, label: g }),
);

interface ProfileInfoStepProps {
    form: InertiaFormProps<UserCreateFormData>;
}

export function ProfileInfoStep({ form }: ProfileInfoStepProps) {
    const { data, setData, errors } = form;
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

    return (
        <div className="mt-6 space-y-4">
            <TextField
                id="designation"
                label="Designation"
                value={data.designation}
                onChange={(e) => setData('designation', e.target.value)}
                error={errors.designation}
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                    id="alternative_email"
                    type="email"
                    label="Alternative Email"
                    value={data.alternative_email}
                    onChange={(e) =>
                        setData('alternative_email', e.target.value)
                    }
                    error={errors.alternative_email}
                />
                <NumberField
                    id="alternative_phone"
                    mode="phone"
                    label="Alternative Phone"
                    value={data.alternative_phone}
                    onChange={(e) =>
                        setData('alternative_phone', e.target.value)
                    }
                    error={errors.alternative_phone}
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <DateField
                    id="dob"
                    label="Date of Birth"
                    value={data.dob}
                    onChange={(val) => setData('dob', val)}
                    error={errors.dob}
                />
                <Listbox
                    id="blood_group"
                    label="Blood Group"
                    data={BLOOD_GROUPS}
                    value={data.blood_group}
                    onChange={(val) => setData('blood_group', val)}
                    placeholder="Select blood group"
                    error={errors.blood_group}
                />
            </div>

            <div className="flex flex-col">
                <label htmlFor="photo" className="text-sm text-gray-800">
                    Photo
                </label>
                <div className="mt-1.5 flex flex-col">
                    <input
                        id="photo"
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                            setData(
                                'photo',
                                e.target.files ? e.target.files[0] : null,
                            )
                        }
                        className="block w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-start text-gray-800 transition-colors duration-200 ease-in-out outline-none file:mr-3 file:rounded-md file:border-0 file:bg-[#E5E5E5] file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-gray-800 hover:border-gray-400 focus:border-primary-600 focus:outline-none"
                    />
                </div>
                {photoPreview && (
                    <img
                        src={photoPreview}
                        alt="Photo preview"
                        className="mt-3 h-24 w-24 rounded-md object-cover"
                    />
                )}
                {errors.photo && (
                    <p className="mt-1 text-xs text-error">{errors.photo}</p>
                )}
            </div>
        </div>
    );
}

interface IdentityComplianceStepProps {
    form: InertiaFormProps<UserCreateFormData>;
}

export function IdentityComplianceStep({ form }: IdentityComplianceStepProps) {
    const { data, setData, errors } = form;

    return (
        <div className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                    id="nid"
                    label="NID"
                    value={data.nid}
                    onChange={(e) => setData('nid', e.target.value)}
                    error={errors.nid}
                />
                <TextField
                    id="passport"
                    label="Passport"
                    value={data.passport}
                    onChange={(e) => setData('passport', e.target.value)}
                    error={errors.passport}
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                    id="birth_certificate"
                    label="Birth Certificate"
                    value={data.birth_certificate}
                    onChange={(e) => setData('birth_certificate', e.target.value)}
                    error={errors.birth_certificate}
                />
                <TextField
                    id="tin"
                    label="TIN"
                    value={data.tin}
                    onChange={(e) => setData('tin', e.target.value)}
                    error={errors.tin}
                />
            </div>
        </div>
    );
}

interface AddressInfoStepProps {
    form: InertiaFormProps<UserCreateFormData>;
    locations: LocationsData;
}

export function AddressInfoStep({ form, locations }: AddressInfoStepProps) {
    const { data, setData, errors } = form;
    const isBangladesh = data.country === 'Bangladesh';
    const districtOptions = isBangladesh && data.division
        ? (locations.bangladeshDistricts[data.division] ?? [])
        : [];

    const handleCountryChange = (val: string) => {
        if (val !== 'Bangladesh') {
            setData({ ...data, country: val, division: '', city: '' });
        } else {
            setData('country', val);
        }
    };

    const handleDivisionChange = (val: string) => {
        setData({ ...data, division: val, city: '' });
    };

    return (
        <div className="mt-6 space-y-4">
            <TextareaField
                id="address"
                label="Address"
                value={data.address}
                onChange={(e) => setData('address', e.target.value)}
                rows={3}
                error={errors.address}
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <Listbox
                    id="country"
                    label="Country"
                    data={locations.countries}
                    value={data.country}
                    onChange={handleCountryChange}
                    placeholder="Select country"
                    error={errors.country}
                />
                {isBangladesh ? (
                    <Listbox
                        id="division"
                        label="Division"
                        data={locations.bangladeshDivisions}
                        value={data.division}
                        onChange={handleDivisionChange}
                        placeholder="Select division"
                        error={errors.division}
                    />
                ) : (
                    <TextField
                        id="division"
                        label="Division"
                        value={data.division}
                        onChange={(e) => setData('division', e.target.value)}
                        error={errors.division}
                    />
                )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                {isBangladesh ? (
                    <Listbox
                        id="city"
                        label="District"
                        data={districtOptions}
                        value={data.city}
                        onChange={(val) => setData('city', val)}
                        placeholder={data.division ? 'Select district' : 'Select a division first'}
                        error={errors.city}
                        disabled={!data.division}
                    />
                ) : (
                    <TextField
                        id="city"
                        label="City"
                        value={data.city}
                        onChange={(e) => setData('city', e.target.value)}
                        error={errors.city}
                    />
                )}
                <TextField
                    id="area"
                    label="Area"
                    value={data.area}
                    onChange={(e) => setData('area', e.target.value)}
                    error={errors.area}
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                    id="zone"
                    label="Zone"
                    value={data.zone}
                    onChange={(e) => setData('zone', e.target.value)}
                    error={errors.zone}
                />
                <TextField
                    id="post_code"
                    label="Post Code"
                    value={data.post_code}
                    onChange={(e) => setData('post_code', e.target.value)}
                    error={errors.post_code}
                />
            </div>
        </div>
    );
}
