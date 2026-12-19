import { Head } from '@inertiajs/react';
import React from 'react';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import { ConfigurationForm } from '@/Modules/CMS/admin/components/configurations/ConfigurationForm';
import type { Configuration } from '@/Modules/CMS/admin/types/configurations/configuration';

interface Props {
    configuration: Configuration;
}

export default function ConfigurationEdit({ configuration }: Props) {
    return (
        <>
            <Head title="Site Configuration" />

            <div className="transition-content w-full pb-5">
                <div className="flex h-full w-full flex-col">
                    <div className="transition-content flex items-center justify-between space-x-4 px-(--margin-x) pt-4">
                        <div className="min-w-0">
                            <h1 className="truncate text-xl font-medium tracking-wide text-gray-800">
                                Site Configuration
                            </h1>
                            <p className="text-sm text-gray-500">
                                Manage your site identity, contact info, social
                                links and CEO section.
                            </p>
                        </div>
                    </div>

                    <div className="transition-content flex grow flex-col px-(--margin-x) pt-3">
                        <ConfigurationForm configuration={configuration} />
                    </div>
                </div>
            </div>
        </>
    );
}

ConfigurationEdit.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
