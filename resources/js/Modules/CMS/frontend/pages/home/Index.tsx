import { Head } from '@inertiajs/react';
import HomePage from '@/Modules/CMS/frontend/components/home/HomePage';
import type {
    HomeConsultation,
    HomeProduct,
    HomeService,
    HomeSlider,
} from '@/Modules/CMS/frontend/types/home/home';

interface HomeIndexProps {
    sliders: HomeSlider[];
    featuredProducts: HomeProduct[];
    services: HomeService[];
    consultations: HomeConsultation[];
}

export default function HomeIndex({
    sliders = [],
    featuredProducts = [],
    services = [],
    consultations = [],
}: HomeIndexProps) {
    return (
        <>
            <Head title="Industrial Electrical, Automation & Equipment Supply">
                <meta
                    name="description"
                    content="Power Strike Industrial Solution supplies electrical, instrumentation and automation equipment and provides installation, commissioning, maintenance and consultancy for LV/MV/HV power, motor control, PLC and SCADA systems."
                />
            </Head>

            <HomePage
                sliders={sliders}
                featuredProducts={featuredProducts}
                services={services}
                consultations={consultations}
            />
        </>
    );
}
