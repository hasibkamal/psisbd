import { ArrowRightIcon, StarIcon } from '@heroicons/react/24/outline';
import { Link } from '@inertiajs/react';

import { Card, Progress } from '@/Core/Admin/components';
import type { CatalogStatBlock } from '../../types/dashboard';
import type { CatalogTypeConfig } from './catalog';
import { CATALOG_STATUSES } from './catalog';

interface StatusBreakdownProps {
    type: CatalogTypeConfig;
    stats: CatalogStatBlock;
}

/** A meter list: one row per status with its count and share of the type's total. */
export function StatusBreakdown({ type, stats }: StatusBreakdownProps) {
    const Icon = type.icon;

    return (
        <Card className="flex flex-col p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-600/10 text-primary-600">
                        <Icon className="size-[18px]" />
                    </div>
                    <h2 className="truncate font-medium tracking-wide text-gray-800">
                        {type.title} by status
                    </h2>
                </div>
                <p className="shrink-0 text-sm text-gray-500">
                    <span className="font-semibold text-gray-800">
                        {stats.total.toLocaleString()}
                    </span>{' '}
                    total
                </p>
            </div>

            <ul className="mt-5 mb-5 space-y-4">
                {CATALOG_STATUSES.map(({ key, label }) => {
                    const count = stats[key];
                    const share =
                        stats.total > 0
                            ? Math.round((count / stats.total) * 100)
                            : 0;

                    return (
                        <li
                            key={key}
                            title={`${label}: ${count.toLocaleString()} of ${stats.total.toLocaleString()} (${share}%)`}
                            className="grid grid-cols-[5.5rem_1fr_4.75rem] items-center gap-3"
                        >
                            <span className="text-sm text-gray-600">
                                {label}
                            </span>
                            <Progress
                                value={share}
                                color="primary"
                                variant="soft"
                                aria-label={`${label} ${type.title.toLowerCase()}: ${count} of ${stats.total}`}
                                className="h-2"
                            />
                            <span className="text-right text-sm text-gray-800 tabular-nums">
                                {count.toLocaleString()}
                                <span className="ml-1 text-xs text-gray-400">
                                    {share}%
                                </span>
                            </span>
                        </li>
                    );
                })}
            </ul>

            <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-150 pt-3 text-sm">
                <span className="flex items-center gap-1.5 text-gray-600">
                    <StarIcon className="size-4 text-amber-500" />
                    <span className="font-medium text-gray-800">
                        {stats.featured.toLocaleString()}
                    </span>{' '}
                    featured
                </span>
                <Link
                    href={type.href}
                    className="group flex items-center gap-1 text-xs-plus font-medium text-primary-600 hover:text-primary-700"
                >
                    Manage
                    <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
            </div>
        </Card>
    );
}
