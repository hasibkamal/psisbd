import React from 'react';
import CarouselCard from '@/Core/Frontend/components/CarouselCard';
import type { HomeSlider } from '@/Modules/CMS/frontend/types/home/home';

interface MainCarouselProps {
    sliders?: HomeSlider[];
}

const MainCarousel: React.FC<MainCarouselProps> = ({ sliders = [] }) => {
    const sliderData = sliders.map((slider) => ({
        id: slider.id,
        title: slider.title,
        info: slider.description ?? '',
        buttonName: '',
        url: '#',
        image: slider.image,
    }));

    return <CarouselCard sliderData={sliderData} />;
};

export default MainCarousel;
