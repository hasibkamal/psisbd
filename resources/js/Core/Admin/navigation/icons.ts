import {
    GalleryThumbnails,
    Globe,
    Handshake,
    LayoutGrid,
    Package,
    Settings,
    ShieldCheck,
    Sliders,
    Users,
    Wrench,
} from 'lucide-react';
import type { ElementType } from 'react';

export const navigationIcons: Record<string, ElementType> = {
    dashboard: LayoutGrid,
    products: Package,
    consultations: Handshake,
    services: Wrench,
    users: Users,
    cms: Globe,
    settings: Settings,
    authentication: ShieldCheck,
    'cms.sliders': GalleryThumbnails,
    'cms.configurations': Sliders,
};
