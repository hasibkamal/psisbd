import { Link } from '@inertiajs/react';
import { Headphones, Mail, Package, Phone } from 'lucide-react';

import { create as inquiriesCreate } from '@/routes/inquiries';
import { index as ordersIndex } from '@/routes/orders';

interface HelpContactCardProps {
    email: string | null;
    phone: string | null;
}

const buttonBaseClass =
    'inline-flex h-11 w-full items-center justify-center gap-2 px-5 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:outline-none sm:w-auto';
const primaryButtonClass = `${buttonBaseClass} bg-gray-900 text-white shadow-sm hover:bg-gray-800 focus-visible:ring-offset-2`;
const secondaryButtonClass = `${buttonBaseClass} border border-gray-200 bg-white text-gray-900 hover:border-gray-300 hover:bg-gray-50`;

export default function HelpContactCard({
    email,
    phone,
}: HelpContactCardProps) {
    return (
        <section className="relative isolate mt-12 overflow-hidden rounded-sm border border-gray-200 bg-white px-5 py-10 text-center sm:mt-16 sm:px-10 sm:py-14">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-primary/10 to-transparent"
            />

            <span className="mx-auto flex size-12 items-center justify-center bg-gray-900 text-white shadow-lg ring-4 shadow-gray-900/20 ring-primary/15 sm:size-14">
                <Headphones className="size-5 sm:size-6" />
            </span>
            <h2 className="mt-5 text-xl font-semibold text-gray-900 sm:text-2xl">
                Still need help?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500">
                Get in touch with the tracking number of your order, RFQ or
                inquiry and our team will get back to you as soon as possible.
            </p>

            <div className="mx-auto mt-7 flex max-w-xs flex-col gap-2.5 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
                {/* No support address configured — the inquiry form is the fallback channel. */}
                {email ? (
                    <a href={`mailto:${email}`} className={primaryButtonClass}>
                        <Mail className="size-4" />
                        Email support
                    </a>
                ) : (
                    <Link
                        href={inquiriesCreate()}
                        className={primaryButtonClass}
                    >
                        <Mail className="size-4" />
                        Send an inquiry
                    </Link>
                )}
                {phone && (
                    <a
                        href={`tel:${phone.replace(/\s/g, '')}`}
                        className={secondaryButtonClass}
                    >
                        <Phone className="size-4" />
                        Call us
                    </a>
                )}
                <Link href={ordersIndex()} className={secondaryButtonClass}>
                    <Package className="size-4" />
                    Track my orders
                </Link>
            </div>
        </section>
    );
}
