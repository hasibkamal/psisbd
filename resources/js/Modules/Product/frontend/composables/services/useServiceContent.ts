import { usePage } from '@inertiajs/react';
import {
    Cog,
    Cpu,
    Gauge,
    MonitorCog,
    PanelsTopLeft,
    PlugZap,
    Ruler,
    ShieldCheck,
    Wrench,
    Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type {
    Service,
    ServiceContent,
    ServiceTextBlock,
} from '@/Modules/Product/frontend/types/services/service';

export const SERVICES_URL = '/services';

/** Contact form topic chip the service pages pre-select. */
export const SERVICE_CONTACT_URL = '/contact?topic=services';

/** Keyword → icon, first match wins; used when a service has no image. */
const ICONS: [RegExp, LucideIcon][] = [
    [/safety|earthing|protection/i, ShieldCheck],
    [/scada|hmi|monitor|network/i, MonitorCog],
    [/plc|automation|programming|dcs/i, Cpu],
    [/panel|mcc|switchboard|fabrication/i, PanelsTopLeft],
    [/vfd|drive|inverter|soft starter/i, Gauge],
    [/calibrat|instrument/i, Ruler],
    [/motor|rewind|gear|bearing/i, Cog],
    [/power factor|capacitor|substation|transformer|switchgear/i, PlugZap],
    [/power|electric|cable|light/i, Zap],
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
    blocks: ServiceTextBlock[];
    items: string[];
} {
    const blocks: ServiceTextBlock[] = [];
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

export function serviceHref(slug: string): string {
    return `${SERVICES_URL}/${slug}`;
}

/**
 * Splits a service's rich-text description into plain-text parts: the lead (its first
 * paragraph that is not a heading), the paragraphs and headings after it, and the scope items.
 */
export function serviceContent(service: Service): ServiceContent {
    const { blocks, items } = parseDescription(service.description ?? '');
    const leadIndex = blocks.findIndex((block) => !block.heading);
    const lead = blocks[leadIndex]?.text ?? '';

    return {
        lead,
        // Headings above the lead only introduce it, so the body starts after the lead.
        paragraphs: leadIndex === -1 ? blocks : blocks.slice(leadIndex + 1),
        scope: items,
        summary: service.seo_meta_description?.trim() || lead,
        Icon:
            ICONS.find(([pattern]) => pattern.test(service.name))?.[1] ??
            Wrench,
    };
}

/** Same as {@link serviceContent}, as a hook for components. */
export function useServiceContent(service: Service): ServiceContent {
    return serviceContent(service);
}

/** The company phone number from the site configuration, when set. */
export function useServiceContact(): { phone: string | null } {
    const site = usePage<{
        configuration?: { configuration?: { phone?: string | null } };
    }>().props.configuration?.configuration;

    return { phone: site?.phone?.trim() || null };
}
