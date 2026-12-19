import { Link } from '@inertiajs/react';
import React from 'react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

interface SliderItem {
    id: number;
    title: string;
    info: string;
    buttonName: string;
    url: string;
    image: string;
}

interface CarouselCardProps {
    sliderData?: SliderItem[];
}

const CarouselCard: React.FC<CarouselCardProps> = ({ sliderData }) => {
    return (
        <div className="bg-white p-0 md:flex md:flex-1 md:flex-col md:pt-4 md:pr-4 lg:pr-0">
            <div className="relative aspect-video min-h-0 w-full overflow-hidden rounded-t-xl sm:aspect-2/1 md:aspect-auto md:flex-1 md:rounded-xl">
                <Swiper
                    modules={[Autoplay, EffectFade, Pagination]}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    speed={700}
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    loop={true}
                    pagination={{ clickable: true }}
                    className="absolute inset-0 h-full w-full"
                    style={
                        {
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            '--swiper-pagination-color': '#fff',
                            '--swiper-pagination-bullet-inactive-color': '#fff',
                            '--swiper-pagination-bullet-inactive-opacity':
                                '0.5',
                        } as React.CSSProperties
                    }
                >
                    {sliderData?.map((item) => (
                        <SwiperSlide
                            key={item.id}
                            className="relative h-full w-full overflow-hidden"
                        >
                            {/* Background image fills the entire slide */}
                            <img
                                src={item.image}
                                alt={item.title}
                                className="absolute inset-0 h-full w-full object-cover"
                            />

                            {/* Bottom gradient keeps overlay text legible on any image */}
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-black/80 via-black/40 to-transparent" />

                            {/* Overlay text / CTA */}
                            <div className="absolute inset-0 z-10 flex items-end justify-start">
                                <div className="w-11/12 pr-6 pb-9 pl-5 sm:w-10/12 sm:pr-16 sm:pb-12 sm:pl-10 lg:w-8/12 xl:w-7/12">
                                    <span className="mb-3 block h-1 w-10 rounded-full bg-primary sm:w-12" />
                                    <h1 className="mb-1.5 line-clamp-2 text-lg leading-tight font-bold tracking-tight text-white drop-shadow-md sm:mb-2 sm:text-2xl lg:text-3xl">
                                        {item.title}
                                    </h1>
                                    {item.info && (
                                        <p className="line-clamp-2 max-w-xl font-sans text-xs leading-5 text-white/85 drop-shadow-sm sm:text-sm sm:leading-6">
                                            {item.info}
                                        </p>
                                    )}
                                    {item.buttonName && (
                                        <Link
                                            href={item.url}
                                            className="mt-5 hidden rounded-lg bg-primary px-6 py-2 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-block"
                                        >
                                            {item.buttonName}
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default CarouselCard;
