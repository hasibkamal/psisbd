import { usePage } from '@inertiajs/react';

import AboutSection from '@/Modules/CMS/frontend/components/home/AboutSection';
import CategoryShowcase from '@/Modules/CMS/frontend/components/home/CategoryShowcase';
import CtaBand from '@/Modules/CMS/frontend/components/home/CtaBand';
import FeaturedProducts from '@/Modules/CMS/frontend/components/home/FeaturedProducts';
import HeroSection from '@/Modules/CMS/frontend/components/home/HeroSection';
import ServicesSection from '@/Modules/CMS/frontend/components/home/ServicesSection';
import type {
    HomeCategory,
    HomeCategoryMenuItem,
    HomeProduct,
    HomeService,
    HomeSiteConfiguration,
    HomeSlider,
} from '@/Modules/CMS/frontend/types/home/home';

interface HomePageProps {
    sliders: HomeSlider[];
    categories: HomeCategory[];
    featuredProducts: HomeProduct[];
    services: HomeService[];
}

const HomePage = ({
    sliders,
    categories,
    featuredProducts,
    services,
}: HomePageProps) => {
    // Shared on every page by HandleInertiaRequests.
    const { categoryMenu = [], configuration } = usePage<{
        categoryMenu?: HomeCategoryMenuItem[];
        configuration?: { configuration?: HomeSiteConfiguration };
    }>().props;

    const site = configuration?.configuration;

    return (
        <div className="bg-background">
            <HeroSection
                sliders={sliders}
                categoriesCount={categoryMenu.length || categories.length}
                servicesCount={services.length}
            />
            <AboutSection description={site?.description} />
            <ServicesSection services={services} />
            <CategoryShowcase
                categories={categories}
                categoryMenu={categoryMenu}
            />
            <FeaturedProducts products={featuredProducts} />
            <CtaBand phone={site?.phone} email={site?.email} />
        </div>
    );
};

export default HomePage;
