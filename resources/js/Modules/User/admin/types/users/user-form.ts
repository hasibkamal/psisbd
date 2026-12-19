import type { UserType } from './user-profile';

export interface LocationsData {
    countries: { value: string; label: string }[];
    bangladeshDivisions: { value: string; label: string }[];
    bangladeshDistricts: Record<string, { value: string; label: string }[]>;
}

export type UserCreateStepKey = 'account' | 'profile' | 'identity' | 'address';

/**
 * Payload shape for the 4-step Create User wizard (POST /admin/users).
 * Subset of UserProfileFormData plus dob/blood_group, which the backend
 * does not validate or persist yet — sent ahead of that work landing.
 */
export interface UserCreateFormData {
    // Step 1: Account Information
    user_type: UserType;
    name: string;
    email: string;
    phone: string;
    password: string;
    password_confirmation: string;

    // Step 2: Profile Information
    designation: string;
    alternative_email: string;
    alternative_phone: string;
    photo: File | null;
    dob: string;
    blood_group: string;

    // Step 3: Identity & Compliance
    nid: string;
    passport: string;
    birth_certificate: string;
    tin: string;

    // Step 4: Address Information
    address: string;
    area: string;
    city: string;
    division: string;
    country: string;
    zone: string;
    post_code: string;
}

export interface UserCreateStep {
    key: UserCreateStepKey;
    label: string;
    description: string;
}

export type UserEditStepKey = 'account' | 'profile' | 'identity' | 'address';

/**
 * Payload shape for the 4-step Edit User wizard (PUT /admin/users/:id).
 * Mirrors UserCreateFormData's step layout, plus the fields
 * (code, preferred_language) that only the edit flow exposes.
 */
export interface UserEditFormData {
    // Step 1: Account Information
    user_type: UserType;
    name: string;
    email: string;
    phone: string;

    // Step 2: Profile Information
    designation: string;
    code: string;
    alternative_email: string;
    alternative_phone: string;
    preferred_language: string;
    photo: File | null;
    dob: string;
    blood_group: string;

    // Step 3: Identity & Compliance
    nid: string;
    passport: string;
    birth_certificate: string;
    tin: string;

    // Step 4: Address Information
    address: string;
    area: string;
    city: string;
    division: string;
    country: string;
    zone: string;
    post_code: string;
}

export interface UserEditStep {
    key: UserEditStepKey;
    label: string;
    description: string;
}