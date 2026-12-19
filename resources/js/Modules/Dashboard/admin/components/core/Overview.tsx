import { PlusIcon } from '@heroicons/react/24/outline';
import { Link, usePage } from '@inertiajs/react';

import { Button, Card } from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import type { CoreDashboardData } from '../../types/dashboard';
import { CATALOG_TYPES } from './catalog';

interface OverviewProps {
    dashboard: CoreDashboardData;
}

/** Greeting, the one headline figure (all listings) and quick-create actions. */
export function Overview({ dashboard }: OverviewProps) {
    const { can } = usePermission();
    const { auth } = usePage().props;
    const firstName = auth.user?.name?.split(' ')[0];

    const types = Object.values(CATALOG_TYPES);
    const total = types.reduce(
        (sum, type) => sum + dashboard[type.key].total,
        0,
    );
    const published = types.reduce(
        (sum, type) => sum + dashboard[type.key].published,
        0,
    );
    const publishedShare =
        total > 0 ? Math.round((published / total) * 100) : 0;

    const actions = types.filter((type) => can(type.createPermission));

    return (
        <Card className="col-span-12 flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
                <p className="text-sm text-gray-500">
                    {firstName ? `Welcome back, ${firstName}` : 'Welcome back'}
                </p>
                <h1 className="mt-1 text-lg font-medium text-gray-800">
                    Catalog overview
                </h1>
                <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-1">
                    <p className="text-5xl leading-none font-semibold text-gray-800">
                        {total.toLocaleString()}
                    </p>
                    <p className="pb-1 text-sm text-gray-500">
                        listings across products, consultations and services
                        <span className="mx-1.5 text-gray-300">·</span>
                        <span className="font-medium text-gray-700">
                            {published.toLocaleString()} published
                        </span>{' '}
                        ({publishedShare}%)
                    </p>
                </div>
            </div>

            {actions.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {actions.map((type) => (
                        <Button
                            key={type.key}
                            component={Link}
                            href={type.createHref}
                            color="primary"
                            variant={
                                type.key === 'products' ? undefined : 'soft'
                            }
                            className="h-9 gap-1.5 rounded-md px-3 text-xs-plus"
                        >
                            <PlusIcon className="size-4" />
                            <span>New {type.singular.toLowerCase()}</span>
                        </Button>
                    ))}
                </div>
            )}
        </Card>
    );
}
