import ContactUsField from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsField';
import type {
    ContactUsFormErrors,
    ContactUsFormField,
    ContactUsFormValues,
} from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

interface ContactUsDetailsStepProps {
    values: ContactUsFormValues;
    errors: ContactUsFormErrors;
    onValueChange: (field: ContactUsFormField, value: string) => void;
}

/** Second step: who we should reply to. Name and email are required; phone and company help route business requests. */
export default function ContactUsDetailsStep({
    values,
    errors,
    onValueChange,
}: ContactUsDetailsStepProps) {
    return (
        <fieldset>
            <legend className="text-base font-semibold text-gray-950">
                How can we reach you?
            </legend>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <ContactUsField
                    field="name"
                    label="Full name"
                    required
                    autoComplete="name"
                    value={values.name}
                    error={errors.name}
                    onValueChange={onValueChange}
                />
                <ContactUsField
                    field="email"
                    label="Email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    value={values.email}
                    error={errors.email}
                    onValueChange={onValueChange}
                />
                <ContactUsField
                    field="phone"
                    label="Phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={values.phone}
                    error={errors.phone}
                    onValueChange={onValueChange}
                />
                <ContactUsField
                    field="company"
                    label="Company"
                    autoComplete="organization"
                    value={values.company}
                    error={errors.company}
                    onValueChange={onValueChange}
                />
            </div>
        </fieldset>
    );
}
