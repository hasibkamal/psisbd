import { usePage } from '@inertiajs/react';
import {
    Activity,
    Boxes,
    Cpu,
    Lightbulb,
    MonitorCog,
    Ruler,
    ShieldCheck,
    Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type {
    Consultation,
    ConsultationContent,
    ConsultationTextBlock,
} from '@/Modules/Product/frontend/types/consultations/consultation';

export const CONSULTATIONS_URL = '/consultations';

/** Contact form topic chip the consultation pages pre-select. */
export const CONSULTATION_CONTACT_URL = '/contact?topic=consultations';

/** Keyword → icon, first match wins; used when a consultation has no image. */
const ICONS: [RegExp, LucideIcon][] = [
    [/safety|hazard|compliance|risk|cyber/i, ShieldCheck],
    [/network|scada|monitor/i, MonitorCog],
    [/automation|feasibility|digital|plc/i, Cpu],
    [/instrument|measure|design review/i, Ruler],
    [/predict|reliab|condition/i, Activity],
    [/spare|inventory|stock|procure/i, Boxes],
    [/energy|power|efficien|electric/i, Zap],
];

/** Elements whose content is not part of the readable description. */
const SKIPPED = new Set([
    'table',
    'figure',
    'script',
    'style',
    'iframe',
    'svg',
]);

/** Elements that start or end a block of text. */
const BLOCKS = /^(p|h[1-6]|div|section|article|blockquote|pre|li|dl|dt|dd)$/;

const ENTITIES: Record<string, string> = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: ' ',
    rsquo: '’',
    lsquo: '‘',
    rdquo: '”',
    ldquo: '“',
    ndash: '–',
    mdash: '—',
    hellip: '…',
};

function decodeEntities(text: string): string {
    return text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code: string) => {
        if (code.startsWith('#')) {
            const value =
                code[1].toLowerCase() === 'x'
                    ? parseInt(code.slice(2), 16)
                    : parseInt(code.slice(1), 10);

            return Number.isNaN(value) ? match : String.fromCodePoint(value);
        }

        return ENTITIES[code.toLowerCase()] ?? match;
    });
}

/**
 * Reads the editor's HTML into plain text: paragraphs and headings in order, and every list
 * item (nested lists included) on its own. A plain tokenizer, so the result is the same on the
 * server (SSR) and in the browser; nothing is ever injected as HTML.
 */
function parseDescription(html: string): {
    blocks: ConsultationTextBlock[];
    items: string[];
} {
    const blocks: ConsultationTextBlock[] = [];
    const items: string[] = [];
    let buffer = '';
    let heading = false;
    let listDepth = 0;
    let skipDepth = 0;

    const flush = () => {
        const text = decodeEntities(buffer).replace(/\s+/g, ' ').trim();

        if (text) {
            if (listDepth > 0) {
                items.push(text);
            } else {
                blocks.push({ text, heading });
            }
        }

        buffer = '';
        heading = false;
    };

    for (const match of html.matchAll(
        /<(\/?)([a-z][a-z0-9]*)\b[^>]*>|<!--[\s\S]*?-->|[^<]+|</gi,
    )) {
        const [token, closing, rawName] = match;

        if (!rawName) {
            if (skipDepth === 0 && !token.startsWith('<!--')) {
                buffer += token;
            }

            continue;
        }

        const name = rawName.toLowerCase();

        if (SKIPPED.has(name)) {
            skipDepth = closing ? Math.max(0, skipDepth - 1) : skipDepth + 1;

            continue;
        }

        if (skipDepth > 0) {
            continue;
        }

        if (name === 'br') {
            buffer += ' ';
        } else if (name === 'ul' || name === 'ol') {
            flush();
            listDepth = closing ? Math.max(0, listDepth - 1) : listDepth + 1;
        } else if (BLOCKS.test(name)) {
            flush();
            heading = !closing && /^h[1-6]$/.test(name);
        }
    }

    flush();

    return { blocks, items };
}

export function consultationHref(slug: string): string {
    return `${CONSULTATIONS_URL}/${slug}`;
}

/**
 * Splits a consultation's rich-text description into plain-text parts: the lead (its first
 * paragraph that is not a heading), the paragraphs and headings after it, and the deliverables.
 */
export function consultationContent(
    consultation: Consultation,
): ConsultationContent {
    const { blocks, items } = parseDescription(consultation.description ?? '');
    const leadIndex = blocks.findIndex((block) => !block.heading);
    const lead = blocks[leadIndex]?.text ?? '';

    return {
        lead,
        // Headings above the lead only introduce it, so the body starts after the lead.
        paragraphs: leadIndex === -1 ? blocks : blocks.slice(leadIndex + 1),
        deliverables: items,
        summary: consultation.seo_meta_description?.trim() || lead,
        Icon:
            ICONS.find(([pattern]) => pattern.test(consultation.name))?.[1] ??
            Lightbulb,
    };
}

/** Same as {@link consultationContent}, as a hook for components. */
export function useConsultationContent(
    consultation: Consultation,
): ConsultationContent {
    return consultationContent(consultation);
}

/** The company phone number from the site configuration, when set. */
export function useConsultationContact(): { phone: string | null } {
    const site = usePage<{
        configuration?: { configuration?: { phone?: string | null } };
    }>().props.configuration?.configuration;

    return { phone: site?.phone?.trim() || null };
}
