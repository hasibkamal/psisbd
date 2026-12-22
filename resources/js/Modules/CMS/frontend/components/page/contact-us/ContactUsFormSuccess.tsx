import {
    Dialog,
    DialogPanel,
    DialogTitle,
    Transition,
    TransitionChild,
} from '@headlessui/react';
import { Check, X } from 'lucide-react';
import { Fragment } from 'react';

interface ContactUsFormSuccessProps {
    open: boolean;
    name: string;
    onClose: () => void;
    /** Runs after the closing animation, so the content does not change while it fades. */
    onClosed: () => void;
}

/**
 * Thank-you popup after a valid submit. Headless UI traps focus inside it, closes it on Escape
 * or a backdrop click, and returns focus to the page afterwards. The form clears once it has closed.
 */
export default function ContactUsFormSuccess({
    open,
    name,
    onClose,
    onClosed,
}: ContactUsFormSuccessProps) {
    const firstName = name.trim().split(/\s+/)[0];

    return (
        <Transition appear show={open} as={Fragment} afterLeave={onClosed}>
            <Dialog as="div" className="relative z-200" onClose={onClose}>
                <TransitionChild
                    as={Fragment}
                    enter="ease-out duration-200"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-150"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-primary-950/60 backdrop-blur-sm" />
                </TransitionChild>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4">
                        <TransitionChild
                            as={Fragment}
                            enter="ease-out duration-200"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-150"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <DialogPanel className="relative w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Close"
                                    className="absolute top-4 right-4 grid h-9 w-9 cursor-pointer place-items-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
                                >
                                    <X className="h-5 w-5" />
                                </button>

                                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-electric-500/15 text-electric-600 ring-8 ring-electric-500/5">
                                    <Check
                                        className="h-8 w-8"
                                        strokeWidth={2.5}
                                    />
                                </span>
                                <DialogTitle className="mt-6 text-xl font-bold tracking-tight text-gray-900">
                                    Thank you{firstName ? `, ${firstName}` : ''}
                                </DialogTitle>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                    Our team will get back to you soon.
                                </p>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="mt-8 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-primary text-sm font-semibold text-white transition-colors hover:bg-primary-700"
                                >
                                    Done
                                </button>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
