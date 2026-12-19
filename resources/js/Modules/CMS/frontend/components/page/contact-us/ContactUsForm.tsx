import { ArrowLeft, ArrowRight, Send } from 'lucide-react';
import { useEffect, useRef } from 'react';

import ContactUsDetailsStep from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsDetailsStep';
import ContactUsFormProgress from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsFormProgress';
import ContactUsFormSuccess from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsFormSuccess';
import { contactGradientButtonClass } from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsGradient';
import ContactUsMessageStep from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsMessageStep';
import ContactUsTopicStep from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsTopicStep';
import { useContactForm } from '@/Modules/CMS/frontend/composables/page/contact-us/useContactForm';
import type { ContactUs } from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

type ContactUsFormProps = Pick<ContactUs, 'topics'>;

/**
 * Three-step message form (topic, details, message). It is static for now: a valid submit only
 * shows the confirmation, and nothing is sent to the backend.
 */
export default function ContactUsForm({ topics }: ContactUsFormProps) {
    const form = useContactForm();
    const bodyRef = useRef<HTMLDivElement>(null);
    const hasMoved = useRef(false);

    // Move focus to the new step's first control when the step changes (not on first render).
    useEffect(() => {
        if (!hasMoved.current) {
            hasMoved.current = true;

            return;
        }

        bodyRef.current
            ?.querySelector<HTMLElement>('input, textarea')
            ?.focus({ preventScroll: true });
    }, [form.stepIndex]);

    const topicLabel =
        topics.find(({ id }) => id === form.values.topic)?.label ?? '';

    return (
        <section
            id="contact-form"
            aria-labelledby="contact-form-title"
            className="relative isolate min-w-0 scroll-mt-32 self-start overflow-hidden rounded-sm border border-gray-200 bg-white shadow-xl shadow-gray-950/5 md:scroll-mt-24 lg:scroll-mt-36"
        >
            {/* Brand-gradient accent along the top edge, with a soft glow behind the header */}
            <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary via-electric-500 to-primary-300"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-16 -z-10 size-64 rounded-full bg-primary/15 blur-3xl"
            />

            <div className="border-b border-gray-200 px-5 pt-6 pb-5 sm:px-8 sm:pt-7 sm:pb-6">
                <h2
                    id="contact-form-title"
                    className="text-xl font-semibold tracking-tight text-gray-950 sm:text-2xl"
                >
                    Send us a message
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                    Three short steps. Fields marked{' '}
                    <span className="text-primary-700">*</span> are required.
                </p>
                {!form.submitted && (
                    <ContactUsFormProgress
                        stepIndex={form.stepIndex}
                        onSelect={form.goTo}
                    />
                )}
            </div>

            {form.submitted ? (
                <ContactUsFormSuccess
                    name={form.values.name}
                    email={form.values.email}
                    onReset={form.reset}
                />
            ) : (
                <form
                    noValidate
                    onSubmit={(event) => {
                        event.preventDefault();

                        if (form.isLastStep) {
                            form.submit();
                        } else {
                            form.next();
                        }
                    }}
                >
                    <div
                        ref={bodyRef}
                        key={form.step}
                        className="animate-in px-5 py-6 duration-300 fade-in sm:px-8 sm:py-8"
                    >
                        {form.step === 'topic' && (
                            <ContactUsTopicStep
                                topics={topics}
                                value={form.values.topic}
                                error={form.errors.topic}
                                onValueChange={form.setValue}
                            />
                        )}
                        {form.step === 'details' && (
                            <ContactUsDetailsStep
                                values={form.values}
                                errors={form.errors}
                                onValueChange={form.setValue}
                            />
                        )}
                        {form.step === 'message' && (
                            <ContactUsMessageStep
                                topicLabel={topicLabel}
                                values={form.values}
                                errors={form.errors}
                                onValueChange={form.setValue}
                                onChangeTopic={() => form.goTo('topic')}
                            />
                        )}
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-gray-200 bg-gray-50 px-5 py-4 sm:px-8">
                        {form.stepIndex > 0 ? (
                            <button
                                type="button"
                                onClick={form.back}
                                className="inline-flex h-11 cursor-pointer items-center gap-2 border border-gray-300 bg-white px-4 text-sm font-semibold text-gray-950 transition-colors hover:border-gray-950 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
                            >
                                <ArrowLeft className="size-4" />
                                Back
                            </button>
                        ) : (
                            <span />
                        )}
                        <button
                            type="submit"
                            className={`group h-11 px-5 text-sm ${contactGradientButtonClass}`}
                        >
                            {form.isLastStep ? 'Send message' : 'Continue'}
                            {form.isLastStep ? (
                                <Send className="size-4" />
                            ) : (
                                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                            )}
                        </button>
                    </div>
                </form>
            )}
        </section>
    );
}
