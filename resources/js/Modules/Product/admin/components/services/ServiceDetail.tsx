import {
    ClockIcon,
    FolderOpenIcon,
    InformationCircleIcon,
    MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';
import type { ReactNode } from 'react';

import { Badge } from '@/Core/Admin/components';

import type { Service } from '../../types/services/service';
import { Card } from '../products/Card';

const STATUS_BADGE_COLOR: Record<
    Service['status'],
    'success' | 'error' | 'info' | 'neutral'
> = {
    draft: 'neutral',
    submitted: 'info',
    published: 'success',
    inactive: 'error',
};

function formatDate(value: string | null): string {
    return value
        ? new Date(value).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
          })
        : '-';
}

function InfoRow({ label, value }: { label: string; value: ReactNode }) {
    return (
        <div className="flex items-start justify-between gap-4 text-sm">
            <span className="text-gray-500">{label}</span>
            <span className="text-right font-medium text-gray-800">
                {value ?? '-'}
            </span>
        </div>
    );
}

/** Read-only view of a service for the admin show page. */
export function ServiceDetail({ service }: { service: Service }) {
    return (
        <div className="grid grid-cols-12 gap-5 sm:gap-6">
            <div className="col-span-12 space-y-5 lg:col-span-8 lg:space-y-6">
                <Card
                    title="General"
                    icon={<InformationCircleIcon className="size-4" />}
                >
                    <div className="flex items-start gap-4">
                        {service.image_url && (
                            <img
                                src={service.image_url}
                                alt={service.name}
                                className="size-24 shrink-0 rounded-lg border border-gray-200 object-cover"
                            />
                        )}
                        <div className="min-w-0 space-y-2">
                            <h2 className="text-xl font-semibold text-gray-800">
                                {service.name}
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                <Badge
                                    color={STATUS_BADGE_COLOR[service.status]}
                                    variant="outlined"
                                >
                                    {service.status}
                                </Badge>
                                {service.is_featured && (
                                    <Badge color="warning" variant="outlined">
                                        Featured
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </div>

                    {service.description ? (
                        <div
                            className="prose prose-sm max-w-none text-gray-700"
                            dangerouslySetInnerHTML={{
                                __html: service.description,
                            }}
                        />
                    ) : (
                        <p className="text-sm text-gray-400">No description.</p>
                    )}
                </Card>

                <Card
                    title="SEO"
                    icon={<MagnifyingGlassIcon className="size-4" />}
                >
                    <InfoRow
                        label="Meta Title"
                        value={service.seo_meta_title}
                    />
                    <InfoRow
                        label="Meta Description"
                        value={service.seo_meta_description}
                    />
                    <InfoRow
                        label="Meta Keywords"
                        value={service.seo_meta_keywords}
                    />
                    <InfoRow label="OG Title" value={service.seo_og_title} />
                    <InfoRow
                        label="OG Description"
                        value={service.seo_og_description}
                    />
                </Card>
            </div>

            <div className="col-span-12 space-y-5 lg:col-span-4 lg:space-y-6">

                <Card
                    title="Display"
                    icon={<FolderOpenIcon className="size-4" />}
                >
                    <InfoRow
                        label="Sort Order"
                        value={service.sort_order ?? '-'}
                    />
                    <InfoRow label="Slug" value={service.slug} />
                </Card>

                <Card title="Dates" icon={<ClockIcon className="size-4" />}>
                    <InfoRow
                        label="Published"
                        value={formatDate(service.published_at)}
                    />
                    <InfoRow
                        label="Created"
                        value={formatDate(service.created_at)}
                    />
                    <InfoRow
                        label="Updated"
                        value={formatDate(service.updated_at)}
                    />
                </Card>
            </div>
        </div>
    );
}
