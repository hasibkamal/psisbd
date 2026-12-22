import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Boxes,
    Cable,
    Cctv,
    ChevronLeft,
    ChevronRight,
    Cog,
    Cpu,
    Flame,
    Gauge,
    Lightbulb,
    MonitorCog,
    Radar,
    ShieldCheck,
    Waypoints,
    Wrench,
    Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { createElement, useMemo, useState } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';
import { A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

import { buildCategoryProductsUrl } from '@/Core/Frontend/utils/productLinks';
import {
    revealClasses,
    useRevealOnScroll,
} from '@/Modules/CMS/frontend/composables/home/useRevealOnScroll';
import type {
    HomeCategory,
    HomeCategoryMenuItem,
} from '@/Modules/CMS/frontend/types/home/home';

interface CategoryShowcaseProps {
    categories: HomeCategory[];
    /** Shared `categoryMenu` prop; its `is_featured` flag picks which categories to show. */
    categoryMenu: HomeCategoryMenuItem[];
}

/** Shown when no category is marked featured. */
const FALLBACK_COUNT = 12;
const MAX_SHOWN = 20;

/** Picks an icon from keywords in the category name; first match wins, so specific terms come first. */
const CATEGORY_ICONS: [RegExp, LucideIcon][] = [
    [/safety/i, ShieldCheck],
    [/cctv|camera|surveillance|access control|security/i, Cctv],
    [/fire|smoke|heat detector/i, Flame],
    [/light|lamp|led/i, Lightbulb],
    [/sensor|encoder|vision|robot/i, Radar],
    [/drive|inverter|servo|motion|vfd/i, Gauge],
    [
        /pressure|temperature|flow|level|measure|calibrat|analytical|instrument|signal|acquisition/i,
        Gauge,
    ],
    [/valve|pneumatic|actuator/i, Waypoints],
    [/cable|wire|termination|connector|gland|lug|conduit|tray/i, Cable],
    [
        /switchgear|breaker|transformer|substation|busbar|relay|power|distribution|ups|generator|battery|earthing|lightning|solar/i,
        Zap,
    ],
    [/hmi|scada|industrial pc|ipc|software|network|communication/i, MonitorCog],
    [/plc|i\/o|module|control|memory|programming/i, Cpu],
    [
        /motor|gear|pulley|belt|chain|sprocket|coupling|bearing|bush|clutch|brake|linear/i,
        Cog,
    ],
    [/tool|spare|maintenance/i, Wrench],
];

function categoryIcon(name: string): LucideIcon {
    return CATEGORY_ICONS.find(([pattern]) => pattern.test(name))?.[1] ?? Boxes;
}

function CategoryCard({ category }: { category: HomeCategory }) {
    const [imageFailed, setImageFailed] = useState(false);
    const icon = categoryIcon(category.name);
    const showImage = Boolean(category.image) && !imageFailed;

    return (
        <Link
            href={buildCategoryProductsUrl({ categorySlug: category.slug })}
            className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/25"
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary-50 via-white to-electric-50">
                {showImage ? (
                    <img
                        src={category.image ?? undefined}
                        alt=""
                        loading="lazy"
                        onError={() => setImageFailed(true)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <>
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-[radial-gradient(rgb(1_50_138/0.09)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] bg-[size:14px_14px]"
                        />
                        <div className="absolute inset-0 grid place-items-center">
                            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-primary shadow-md ring-1 shadow-primary/10 ring-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                                {createElement(icon, {
                                    className: 'h-8 w-8',
                                    strokeWidth: 1.5,
                                })}
                            </span>
                        </div>
                    </>
                )}
            </div>

            <div className="flex flex-1 items-center justify-between gap-3 p-4">
                <span className="min-w-0">
                    <span className="block truncate font-semibold text-gray-900 transition-colors group-hover:text-primary">
                        {category.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-gray-500">
                        Explore range
                    </span>
                </span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gray-100 text-gray-500 transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                </span>
            </div>
        </Link>
    );
}

const CategoryShowcase = ({
    categories,
    categoryMenu,
}: CategoryShowcaseProps) => {
    const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
    const [headingRef, headingVisible] = useRevealOnScroll();
    const [sliderRef, sliderVisible] = useRevealOnScroll({ threshold: 0.05 });

    const shown = useMemo(() => {
        const featuredIds = new Set(
            categoryMenu
                .filter((item) => item.is_featured)
                .map((item) => item.id),
        );
        const featured = categories.filter((category) =>
            featuredIds.has(category.id),
        );

        return (
            featured.length > 0 ? featured : categories.slice(0, FALLBACK_COUNT)
        ).slice(0, MAX_SHOWN);
    }, [categories, categoryMenu]);

    if (shown.length === 0) {
        return null;
    }

    const totalCategories = categoryMenu.length || categories.length;

    return (
        <section
            aria-labelledby="categories-heading"
            className="overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
        >
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                <div
                    ref={headingRef}
                    className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${revealClasses(headingVisible)}`}
                >
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase">
                            Equipment Supply
                        </span>
                        <h2
                            id="categories-heading"
                            className="mt-4 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-4xl"
                        >
                            Equipment for every part of your plant
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-pretty text-gray-600 sm:text-lg">
                            From PLCs and drives to sensors, bearings and
                            switchgear: original equipment from internationally
                            recognised brands.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/products"
                            className="group mr-auto inline-flex items-center gap-2 text-sm font-semibold text-primary md:mr-2"
                        >
                            All {totalCategories} categories
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                        <button
                            type="button"
                            aria-label="Previous categories"
                            onClick={() => swiper?.slidePrev()}
                            className="grid h-11 w-11 place-items-center rounded-full border border-gray-200 bg-white text-gray-700 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            type="button"
                            aria-label="Next categories"
                            onClick={() => swiper?.slideNext()}
                            className="grid h-11 w-11 place-items-center rounded-full border border-gray-200 bg-white text-gray-700 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div
                    ref={sliderRef}
                    className={`mt-12 ${revealClasses(sliderVisible)}`}
                >
                    {/* `overflow-visible` lets the next card peek past the container edge;
                        the section's own overflow-hidden keeps the page from scrolling sideways. */}
                    <Swiper
                        modules={[Autoplay, A11y]}
                        onSwiper={setSwiper}
                        loop={shown.length > 10}
                        speed={700}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        spaceBetween={16}
                        slidesPerView={1.35}
                        breakpoints={{
                            480: { slidesPerView: 2.15, spaceBetween: 16 },
                            768: { slidesPerView: 3.2, spaceBetween: 20 },
                            1024: { slidesPerView: 4, spaceBetween: 24 },
                            1440: { slidesPerView: 5, spaceBetween: 24 },
                        }}
                        className="overflow-visible!"
                    >
                        {shown.map((category) => (
                            <SwiperSlide key={category.id} className="h-auto!">
                                <CategoryCard category={category} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default CategoryShowcase;
