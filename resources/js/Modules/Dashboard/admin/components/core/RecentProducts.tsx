import { ArrowRightIcon, PhotoIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';
import { Link } from '@inertiajs/react';

import {
    Badge,
    Button,
    Card,
    TBody,
    Table,
    Td,
    Th,
    THead,
    Tr,
} from '@/Core/Admin/components';

import type { RecentProduct } from '../../types/dashboard';
import { CATALOG_TYPES, findStatus, formatDate } from './catalog';

interface RecentProductsProps {
    products: RecentProduct[];
}

export function RecentProducts({ products }: RecentProductsProps) {
    return (
        <Card className="col-span-12 flex flex-col">
            <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-5">
                <h2 className="truncate font-medium tracking-wide text-gray-800">
                    Recent products
                </h2>
                <Button
                    component={Link}
                    href={CATALOG_TYPES.products.href}
                    color="primary"
                    variant="soft"
                    className="h-8 shrink-0 gap-1.5 rounded-md px-3 text-xs"
                >
                    <span>View all</span>
                    <ArrowRightIcon className="size-4" />
                </Button>
            </div>

            <div className="table-wrapper mt-3 min-w-full overflow-x-auto">
                <Table hoverable className="w-full text-left rtl:text-right">
                    <THead>
                        <Tr>
                            <Th>Product</Th>
                            <Th>Category</Th>
                            <Th>Added</Th>
                            <Th>Status</Th>
                        </Tr>
                    </THead>
                    <TBody>
                        {products.length === 0 && (
                            <Tr>
                                <Td
                                    colSpan={4}
                                    className="py-8 text-center text-gray-400"
                                >
                                    No products yet
                                </Td>
                            </Tr>
                        )}
                        {products.map((product) => (
                            <RecentProductRow
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </TBody>
                </Table>
            </div>
        </Card>
    );
}

function RecentProductRow({ product }: { product: RecentProduct }) {
    const status = findStatus(product.status);

    return (
        <Tr className="border-y border-transparent border-b-gray-200 last:border-b-0">
            <Td>
                <div className="flex items-center gap-3">
                    {product.image ? (
                        <img
                            src={product.image}
                            alt=""
                            className="size-10 shrink-0 rounded-lg object-cover"
                        />
                    ) : (
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-300">
                            <PhotoIcon className="size-5" />
                        </div>
                    )}
                    <div className="flex min-w-0 items-center gap-1.5">
                        <Link
                            href={CATALOG_TYPES.products.showHref(product.id)}
                            className="truncate font-medium text-gray-800 hover:text-primary-600 hover:underline"
                        >
                            {product.name}
                        </Link>
                        {product.is_featured && (
                            <StarIcon
                                className="size-4 shrink-0 text-amber-500"
                                aria-label="Featured"
                            />
                        )}
                    </div>
                </div>
            </Td>
            <Td>{product.category ?? '-'}</Td>
            <Td className="whitespace-nowrap">
                {formatDate(product.created_at)}
            </Td>
            <Td>
                {status ? (
                    <Badge color={status.color} variant="soft">
                        {status.label}
                    </Badge>
                ) : (
                    '-'
                )}
            </Td>
        </Tr>
    );
}
