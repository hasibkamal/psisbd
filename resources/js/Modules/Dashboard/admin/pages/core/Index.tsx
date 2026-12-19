import { Head } from '@inertiajs/react';
import React from 'react';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import { CATALOG_TYPES } from '../../components/core/catalog';
import { Overview } from '../../components/core/Overview';
import { RecentList } from '../../components/core/RecentList';
import { RecentProducts } from '../../components/core/RecentProducts';
import { Statistics } from '../../components/core/Statistics';
import { StatusBreakdown } from '../../components/core/StatusBreakdown';
import type { CoreDashboardData } from '../../types/dashboard';

interface CoreDashboardProps {
    dashboard: CoreDashboardData;
}

export default function CoreDashboard({ dashboard }: CoreDashboardProps) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="transition-content mt-4 grid grid-cols-12 gap-4 px-(--margin-x) pb-8 sm:mt-5 sm:gap-5 lg:mt-6 lg:gap-6">
                <Overview dashboard={dashboard} />

                <Statistics dashboard={dashboard} />

                <div className="col-span-12 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-6">
                    {Object.values(CATALOG_TYPES).map((type) => (
                        <StatusBreakdown
                            key={type.key}
                            type={type}
                            stats={dashboard[type.key]}
                        />
                    ))}
                </div>

                <RecentProducts products={dashboard.recent_products} />

                <div className="col-span-12 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2 lg:gap-6">
                    <RecentList
                        type={CATALOG_TYPES.consultations}
                        items={dashboard.recent_consultations}
                    />
                    <RecentList
                        type={CATALOG_TYPES.services}
                        items={dashboard.recent_services}
                    />
                </div>
            </div>
        </>
    );
}

CoreDashboard.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
