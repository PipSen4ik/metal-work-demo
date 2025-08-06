import React from 'react';
import {Swiper} from 'swiper/react';
import {Navigation} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

type propTypes = {
    slides: Array<JSX.Element>,
    classname: string
}

const SwiperCustom: React.FC<propTypes> = ({slides, classname}) => {
    return <Swiper
        navigation={true}
        modules={[Navigation]}
        loop={true}
        centeredSlides={true}
        allowTouchMove={true}
        breakpoints={{
            320: {
                slidesPerView: 1.1,
                spaceBetween: 5,
            },
            360: {
                slidesPerView: 1.2,
                spaceBetween: 5,
            },
            420: {
                slidesPerView: 1.3,
                spaceBetween: 5,
            },
            768: {
                slidesPerView: 1.1,
                spaceBetween: 20,
            },
            900: {
                slidesPerView: 1.25,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 1.4,
                spaceBetween: 20,
            },
            1140: {
                slidesPerView: 1.6,
                spaceBetween: 20,
            },
            1280: {
                slidesPerView: 1.8,
                spaceBetween: 20,
            },
            1600: {
                slidesPerView: 1.8,
                spaceBetween: 30,
            },
            1920: {
                slidesPerView: 2.1,
                spaceBetween: 30,
            },
            2560: {
                slidesPerView: 2.8,
                spaceBetween: 30,
            }
        }}
        className={classname}>
        {slides}
    </Swiper>
}

export default SwiperCustom;
