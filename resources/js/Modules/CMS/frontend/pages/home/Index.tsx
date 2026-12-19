import { Head } from '@inertiajs/react';
import type { Category } from '@/Core/Frontend/types';
import HomePage from '@/Modules/CMS/frontend/components/home/HomePage';
import type {
    HomeProduct,
    HomeSlider,
} from '@/Modules/CMS/frontend/types/home/home';

interface HomeIndexProps {
    sliders: HomeSlider[];
    categories: Category[];
    featuredProducts: HomeProduct[];
}

export default function HomeIndex({
    sliders,
    categories,
    featuredProducts,
}: HomeIndexProps) {
    return (
        <>
            <Head title="Home" />

            <HomePage
                sliders={sliders}
                categories={categories}
                featuredProducts={featuredProducts}
            />
        </>
    );
}