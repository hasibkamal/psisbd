import { ArrowRightIcon, PhotoIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';
import { Link } from '@inertiajs/react';

import { Badge, Card } from '@/Core/Admin/components';
import type { RecentCatalogItem } from '../../types/dashboard';
import type { CatalogTypeConfig } from './catalog';
import { findStatus, formatDate } from './catalog';

interface RecentListProps {
    type: CatalogTypeConfig;
    items: RecentCatalogItem[];
}

/** Compact list of the latest consultations or services. */
export function RecentList({ type, items }: RecentListProps) {
    return (
        <Card className="flex flex-col p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
                <h2 className="truncate font-medium tracking-wide text-gray-800">
                    Recent {type.title.toLowerCase()}
                </h2>
                <Link
                    href={type.href}
                    className="group flex shrink-0 items-center gap-1 text-xs-plus font-medium text-primary-600 hover:text-primary-700"
                >
                    View all
                    <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
            </div>

            {items.length === 0 ? (
                <p className="py-8 text-center text-sm text-gray-400">
                    No {type.title.toLowerCase()} yet
                </p>
            ) : (
                <ul className="mt-3 divide-y divide-gray-150">
                    {items.map((item) => {
                        const status = findStatus(item.status);

                        return (
                            <li
                                key={item.id}
                                className="flex items-center gap-3 py-3"
                            >
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt=""
                                        className="size-10 shrink-0 rounded-lg object-cover"
                                    />
                                ) : (
                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-300">
                                        <PhotoIcon className="size-5" />
                                    </div>
                                )}
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-1.5">
                                        <Link
                                            href={type.showHref(item.id)}
                                            className="truncate font-medium text-gray-800 hover:text-primary-600 hover:underline"
                                        >
                                            {item.name}
                                        </Link>
                                        {item.is_featured && (
                                            <StarIcon
                                                className="size-4 shrink-0 text-amber-500"
                                                aria-label="Featured"
                                            />
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-400">
                                        Added {formatDate(item.created_at)}
                                    </p>
                                </div>
                                {status && (
                                    <Badge
                                        color={status.color}
                                        variant="soft"
                                        className="shrink-0"
                                    >
                                        {status.label}
                                    </Badge>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </Card>
    );
}
