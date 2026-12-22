import { usePage } from '@inertiajs/react';

import AboutSection from '@/Modules/CMS/frontend/components/home/AboutSection';
import CategoryShowcase from '@/Modules/CMS/frontend/components/home/CategoryShowcase';
import ConsultationsSection from '@/Modules/CMS/frontend/components/home/ConsultationsSection';
import CtaBand from '@/Modules/CMS/frontend/components/home/CtaBand';
import FeaturedProducts from '@/Modules/CMS/frontend/components/home/FeaturedProducts';
import HeroSection from '@/Modules/CMS/frontend/components/home/HeroSection';
import ServicesSection from '@/Modules/CMS/frontend/components/home/ServicesSection';
import type {
    HomeCategory,
    HomeCategoryMenuItem,
    HomeConsultation,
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
    consultations: HomeConsultation[];
}

const HomePage = ({
    sliders,
    categories,
    featuredProducts,
    services,
    consultations,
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
            <ConsultationsSection consultations={consultations} />
            <CtaBand
                phone={site?.phone}
                email={site?.email}
                address={site?.address}
            />
        </div>
    );
};

export default HomePage;
