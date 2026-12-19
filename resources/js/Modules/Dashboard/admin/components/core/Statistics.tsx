import { ArrowRightIcon, Squares2X2Icon } from '@heroicons/react/24/outline';
import { Link } from '@inertiajs/react';
import type { CSSProperties, ComponentType } from 'react';

import { Button, Card } from '@/Core/Admin/components';
import type { CoreDashboardData } from '../../types/dashboard';
import { CATALOG_TYPES } from './catalog';

interface Stat {
    title: string;
    subtitle: string;
    value: string;
    from: string;
    to: string;
    icon: ComponentType<{ className?: string }>;
    href: string;
}

interface StatisticsProps {
    dashboard: CoreDashboardData;
}

export function Statistics({ dashboard }: StatisticsProps) {
    const stats: Stat[] = [
        ...Object.values(CATALOG_TYPES).map((type) => ({
            title: type.title,
            subtitle: `${dashboard[type.key].published.toLocaleString()} published · ${dashboard[type.key].featured.toLocaleString()} featured`,
            value: dashboard[type.key].total.toLocaleString(),
            from: type.gradient.from,
            to: type.gradient.to,
            icon: type.icon,
            href: type.href,
        })),
        {
            title: 'Categories',
            subtitle: 'Product categories',
            value: dashboard.catalog.categories.toLocaleString(),
            from: '#3a6fd0',
            to: '#01328a',
            icon: Squares2X2Icon,
            href: '/admin/product-categories',
        },
    ];

    return (
        <div className="col-span-12">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
                {stats.map((stat) => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>
        </div>
    );
}

function StatCard({
    title,
    subtitle,
    value,
    from,
    to,
    icon: Icon,
    href,
}: Stat) {
    const style = {
        '--stat-from': from,
        '--stat-to': to,
    } as CSSProperties;

    return (
        <Card
            skin="none"
            style={style}
            className="stat-card-waves relative overflow-hidden p-4 text-white"
        >
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="text-sm-plus font-semibold">{title}</p>
                    <p className="truncate text-xs text-white/80">{subtitle}</p>
                </div>
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <Icon className="size-6 text-white" />
                </div>
            </div>
            <p className="mt-3 text-3xl font-semibold">{value}</p>
            <Button
                unstyled
                component={Link}
                href={href}
                className="group mt-2 -ml-2 flex w-fit items-center gap-1 rounded-md px-2 py-1 text-xs-plus font-medium text-white/90 transition-colors hover:bg-white/20 hover:text-white active:bg-white/25"
            >
                <span>View all</span>
                <ArrowRightIcon className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1" />
            </Button>
        </Card>
    );
}
