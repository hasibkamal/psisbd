import { Link } from '@inertiajs/react';
import { ArrowRight, Cog, Mail, MessageCircle, Phone } from 'lucide-react';

import {
    revealClasses,
    useRevealOnScroll,
} from '@/Modules/CMS/frontend/composables/home/useRevealOnScroll';

interface CtaBandProps {
    /** From the admin configuration; each contact option is hidden until it is set. */
    phone?: string | null;
    email?: string | null;
}

const CtaBand = ({ phone, email }: CtaBandProps) => {
    const [bandRef, bandVisible] = useRevealOnScroll();
    // WhatsApp's click-to-chat link needs the number in international format, digits only.
    const whatsappNumber = (phone ?? '').replace(/\D/g, '');

    return (
        <section
            aria-labelledby="cta-heading"
            className="bg-background px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-28 xl:px-10"
        >
            <div
                ref={bandRef}
                className={`relative isolate mx-auto max-w-screen-2xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary-800 via-primary-700 to-electric-700 px-6 py-12 text-white shadow-2xl shadow-primary-900/25 sm:px-12 sm:py-14 lg:px-16 lg:py-16 ${revealClasses(bandVisible)}`}
            >
                {/* Decoration: blueprint grid, glow and a slow gear. */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.07)_1px,transparent_1px)] [mask-image:linear-gradient(to_left,black,transparent_70%)] bg-[size:44px_44px]"
                />
                <div
                    aria-hidden="true"
                    className="absolute -top-24 right-1/4 -z-10 h-72 w-72 rounded-full bg-electric-400/30 blur-[100px]"
                />
                <Cog
                    aria-hidden="true"
                    strokeWidth={0.6}
                    className="absolute -right-16 -bottom-20 -z-10 h-80 w-80 text-white/10 motion-safe:animate-[spin_50s_linear_infinite] sm:h-96 sm:w-96"
                />

                <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-2xl">
                        <h2
                            id="cta-heading"
                            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
                        >
                            Have a project or a part number?
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-pretty text-white/75 sm:text-lg">
                            Send us your requirement or specification. Our
                            engineers will reply with the right options and a
                            quotation.
                        </p>

                        {(phone || email) && (
                            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
                                {phone && (
                                    <a
                                        href={`tel:${phone.replace(/\s/g, '')}`}
                                        className="inline-flex items-center gap-2 transition-colors hover:text-white"
                                    >
                                        <Phone className="h-4 w-4" />
                                        {phone}
                                    </a>
                                )}
                                {email && (
                                    <a
                                        href={`mailto:${email}`}
                                        className="inline-flex items-center gap-2 break-all transition-colors hover:text-white"
                                    >
                                        <Mail className="h-4 w-4 shrink-0" />
                                        {email}
                                    </a>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                        <Link
                            href="/contact"
                            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-primary shadow-lg shadow-primary-950/20 transition-all duration-300 hover:bg-electric-50 hover:shadow-xl sm:text-base"
                        >
                            Request a Quote
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                        {whatsappNumber ? (
                            <a
                                href={`https://wa.me/${whatsappNumber}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur transition-colors duration-300 hover:bg-white/20 sm:text-base"
                            >
                                <MessageCircle className="h-4 w-4" />
                                WhatsApp us
                            </a>
                        ) : (
                            <Link
                                href="/products"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur transition-colors duration-300 hover:bg-white/20 sm:text-base"
                            >
                                Browse Products
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CtaBand;
