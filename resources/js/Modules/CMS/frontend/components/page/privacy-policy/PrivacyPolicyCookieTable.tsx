import type { PrivacyPolicyCookie } from '@/Modules/CMS/frontend/types/page/privacy-policy/privacy-policy';

interface PrivacyPolicyCookieTableProps {
    cookies: PrivacyPolicyCookie[];
}

const headClass =
    'px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-gray-500 uppercase';

/** A table from `sm`; below that each row stacks into its own block. */
export default function PrivacyPolicyCookieTable({
    cookies,
}: PrivacyPolicyCookieTableProps) {
    return (
        <div className="overflow-hidden border border-gray-200">
            <table className="w-full text-left text-sm max-sm:block sm:table-fixed">
                <thead className="border-b border-gray-200 bg-gray-50 max-sm:hidden">
                    <tr>
                        <th scope="col" className={`${headClass} w-40`}>
                            Name
                        </th>
                        <th scope="col" className={headClass}>
                            Purpose
                        </th>
                        <th scope="col" className={`${headClass} w-36`}>
                            Type
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 max-sm:block">
                    {cookies.map((cookie) => (
                        <tr
                            key={cookie.name}
                            className="align-top max-sm:block max-sm:space-y-1.5 max-sm:px-4 max-sm:py-3.5"
                        >
                            <th
                                scope="row"
                                className="font-semibold text-gray-900 max-sm:block sm:px-4 sm:py-3"
                            >
                                {cookie.name}
                            </th>
                            <td className="leading-6 text-gray-600 max-sm:block sm:px-4 sm:py-3">
                                {cookie.purpose}
                            </td>
                            <td className="max-sm:block sm:px-4 sm:py-3">
                                <span className="inline-flex border border-gray-200 bg-gray-50 px-2 py-0.5 text-xs font-medium text-gray-700">
                                    {cookie.type}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
