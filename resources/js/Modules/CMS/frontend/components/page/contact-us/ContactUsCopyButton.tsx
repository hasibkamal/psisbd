import { Check, Copy } from 'lucide-react';
import { useEffect, useState, useSyncExternalStore } from 'react';

interface ContactUsCopyButtonProps {
    value: string;
    label: string;
}

const subscribe = () => () => {};
const clipboardSupported = () => Boolean(navigator.clipboard?.writeText);
// Report no support before hydration, so the first render matches the server.
const serverSnapshot = () => false;

/** Copies a contact value to the clipboard and confirms it for a moment; hidden where the Clipboard API is unavailable. */
export default function ContactUsCopyButton({
    value,
    label,
}: ContactUsCopyButtonProps) {
    const [copied, setCopied] = useState(false);
    const supported = useSyncExternalStore(
        subscribe,
        clipboardSupported,
        serverSnapshot,
    );

    useEffect(() => {
        if (!copied) {
            return;
        }

        const timer = setTimeout(() => setCopied(false), 2000);

        return () => clearTimeout(timer);
    }, [copied]);

    if (!supported) {
        return null;
    }

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <button
            type="button"
            onClick={copy}
            aria-label={
                copied ? `${label} copied` : `Copy ${label.toLowerCase()}`
            }
            className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-semibold ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:outline-none ${
                copied
                    ? 'bg-electric-500/10 text-electric-700 ring-electric-500/30'
                    : 'bg-white text-gray-600 ring-gray-200 hover:text-primary hover:ring-primary/30'
            }`}
        >
            {copied ? (
                <Check className="size-3.5" strokeWidth={3} />
            ) : (
                <Copy className="size-3.5" />
            )}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
    );
}
