import React, {useEffect, useState} from 'react';
import {SwiperSlide} from "swiper/react";
import {connect} from "react-redux";
import {
    setAmountSlides,
    setLeftButtonDom,
    setRightButtonDom,
    setSlideIndex
} from "@/redux-toolkit/carouselInfoRangeOfEquipment/carouselInfoRangeOfEquipment-slice";
import {RootState} from "@/redux-toolkit/redux-store";

import SwiperItem from "@/components/carousel-info-range-of-equipment/swiper-item/swiperItemContent";
import SectionThird from "@/components/pages/equipment/sections/sectionThird/section-third";
import {handleClickArrow} from "@/components/carousel-info-range-of-equipment/help-functions";

import img1 from "@/assets/images/pages/equipment/sectionThird/1.png"
import img2 from "@/assets/images/pages/equipment/sectionThird/2.png"
import img3 from "@/assets/images/pages/equipment/sectionThird/3.png"
import img4 from "@/assets/images/pages/equipment/sectionThird/4.png"

// @ts-ignore
const SectionThirdContainer = ({setSlideIndex, setAmountSlides, setLeftButtonDom, leftButtonDom, setRightButtonDom, rightButtonDom, currentSlideIndex, amountSlides}) => {
    const [isActiveSlideElement, setActiveNextSlide] = useState(null);

    const slides = [
        {
            descriptionTwo: ["Мощность лазера до 6000вт", "Фокусирующее расстояние 150/200mm", "Скорость регулирования фокуса 100mm/s"],
            title: <>OSPRI - LC608</>,
            description: <>Волокно-оптическая лазерная режущая головка с функцией автоматического фокуса</>,
            image: img1,
            imageAlt: "image 1"
        },
        {
            descriptionTwo: ["Мощность лазера до 4000вт", "Фокусирующее расстояние 125/150mm", "Скорость регулирования фокуса 100mm/s"],
            title: <>OSPRI-LC208</>,
            description: "Автоматическая лазерная головка. Применяется для оптоволоконного лазерного источника",
            image: img2,
            imageAlt: "image 2"
        }, {
            descriptionTwo: ["Мощность лазера до 2000вт", "Фокусирующее расстояние 125/150mm", "Коллимационное расстояние 100mm"],
            title: <>OSPRI-LC209</>,
            description: "Лазерная головка, с ручным фокусом.",
            image: img3,
            imageAlt: "image 3"
        }, {
            descriptionTwo: ["Мощность лазера до 4000вт", "Фокусирующее расстояние 125/150mm", "Скорость регулирования фокуса 100 mm/s"],
            title: <>OSPRI-LC40</>,
            description: <>Лазерная головка для резки с автофокусом</>,
            image: img4,
            imageAlt: "image 4"
        }
    ]

    // ловим левую кнопку
    useEffect(() => {
        const leftArrowElement = document.querySelectorAll("div.firstCarousel .swiper-button-prev")

        if (leftArrowElement.length > 0) {
            // @ts-ignore
            setLeftButtonDom({
                page: "equipment",
                leftButtonDom: leftArrowElement[0]
            });
        }

        // Очистка при размонтировании компонента
        return () => {
            setLeftButtonDom({
                page: "equipment",
                leftButtonDom: null
            });
        };
    }, []);

    // ловим правую кнопку
    useEffect(() => {
        const rightArrowElement = document.querySelectorAll("div.firstCarousel .swiper-button-next")

        if (rightArrowElement.length > 0) {
            // @ts-ignore
            setRightButtonDom({
                page: "equipment",
                rightButtonDom: rightArrowElement[0]
            });
        }

        // Очистка при размонтировании компонента
        return () => {
            setRightButtonDom({
                page: "equipment",
                rightButtonDom: null
            });
        };
    }, []);

    // ловим текущий слайд
    useEffect(() => {
        const activeSlideElement = document.querySelectorAll("div.firstCarousel div.swiper-wrapper")

        if (activeSlideElement.length > 0) {
            // @ts-ignore
            setActiveNextSlide(activeSlideElement[0]);
        }

        // Очистка при размонтировании компонента
        return () => {
            setActiveNextSlide(null);
        };
    }, []);

    const handleSetSlide = (slide: number) => {
        setSlideIndex({
            page: "equipment",
            slideIndex: slide
        })
    }

    // после поимки текущего слайда, прослушиваем изменения карусели и хватаем index текущего слайда
    useEffect(() => {
        if (isActiveSlideElement != null) {
            // @ts-ignore
            const countSlides = isActiveSlideElement.querySelectorAll("div.swiper-slide").length
            setAmountSlides({
                page: "equipment",
                amountSlides: countSlides
            })

            const observer = new MutationObserver(mutationRecords => {
                mutationRecords.forEach(record => {
                    const targetClassActiveSlide = "swiper-slide swiper-slide-active"
                    if (record) {
                        // @ts-ignore
                        if (record.target.className == targetClassActiveSlide) {
                            const node = record.target
                            // @ts-ignore
                            const nextSlide = node.attributes["data-swiper-slide-index"].value
                            handleSetSlide(nextSlide)
                        }
                    }
                })
            });
            const targetNode = isActiveSlideElement
            const config = {childList: true, subtree: true, attributes: true};
            // @ts-ignore
            observer.observe(targetNode, config);

            // Очистка при размонтировании компонента
            return () => {
                observer.disconnect();
            };
        }
    }, [isActiveSlideElement]);

    const slidesItems = slides.map((slide, index) => {
        return <SwiperSlide key={index}>
            <SwiperItem descriptionTwo={slide.descriptionTwo} title={slide.title} description={slide.description}
                        image={slide.image} imageAlt={slide.imageAlt}/>
        </SwiperSlide>
    })

    // @ts-ignore
    return <SectionThird slidesItems={slidesItems} currentSlideIndex={Number(currentSlideIndex) + 1}
        // @ts-ignore
                         amountSlides={amountSlides} handleClickArrow={handleClickArrow}
                         rightArrowElement={rightButtonDom}
                         leftArrowElement={leftButtonDom}/>
}

const mapStateToProps = (state: RootState) => {
    return {
        currentSlideIndex: state.carouselInfoRangeOfEquipmentReducer.pages["equipment"].currentSlideIndex,
        amountSlides: state.carouselInfoRangeOfEquipmentReducer.pages["equipment"].amountSlides,
        leftButtonDom: state.carouselInfoRangeOfEquipmentReducer.pages["equipment"].leftButtonDom,
        rightButtonDom: state.carouselInfoRangeOfEquipmentReducer.pages["equipment"].rightButtonDom
    }
}

const mapDispatchToProps = {
    setSlideIndex,
    setAmountSlides,
    setLeftButtonDom,
    setRightButtonDom
}

export default connect(mapStateToProps, mapDispatchToProps)(SectionThirdContainer);