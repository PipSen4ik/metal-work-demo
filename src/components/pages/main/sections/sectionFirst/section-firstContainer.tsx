import React, {useEffect, useState} from 'react';
import {SwiperSlide} from "swiper/react";
import {connect} from "react-redux";
import {
    setAmountSlides,
    setLeftButtonDom,
    setRightButtonDom,
    setSlideIndex
} from "@/redux-toolkit/carouselInfoRangeOfServices/carouselInfoRangeOfServices-slice";
import {RootState} from "@/redux-toolkit/redux-store";

import SwiperItem from "@/components/carousel-info-range-of-services/swiper-item/swiperItemContent";
import SectionFirst from "@/components/pages/main/sections/sectionFirst/section-first";
import {handleClickArrow} from "@/components/carousel-info-range-of-services/help-functions";

import contruction from "@/assets/images/pages/main/sectionFirst/contruction.png"
import laser from "@/assets/images/pages/main/sectionFirst/laser.png"
import painting from "@/assets/images/pages/main/sectionFirst/painting.png"
import sandBlasting from "@/assets/images/pages/main/sectionFirst/sandblasing.png"
import lightSupport from "@/assets/images/pages/main/sectionFirst/light support.png"
import cutting from "@/assets/images/pages/main/sectionFirst/cutting.png"
import flexible from "@/assets/images/pages/main/sectionFirst/flexible.png"


// @ts-ignore
const SectionFirstContainer = ({setSlideIndex, setAmountSlides, setLeftButtonDom, leftButtonDom, setRightButtonDom, rightButtonDom, currentSlideIndex, amountSlides}) => {
    const [isActiveSlideElement, setActiveNextSlide] = useState(null);

    const slides = [
        {
            descriptionTwo: "Полный цикл изготовления",
            title: <><span>Производство</span><br/>металлоконструкций</>,
            description: "Изготовление крупногабаритных металлических конструкций",
            image: contruction,
            imageAlt: "contruction"
        }, {
            descriptionTwo: "Полный цикл изготовления",
            title: <><span>Лазерная резка</span><br/>металла</>,
            description: <>Изготовление металлических<br/>изделий с высокой точностью</>,
            image: laser,
            imageAlt: "laser"
        }, {
            descriptionTwo: "Полный цикл изготовления",
            title: <><span>Порошковая</span><br/>покраска</>,
            description: "Покраска металлических конструкций методом порошковой окраски",
            image: painting,
            imageAlt: "painting"
        }, {
            descriptionTwo: "Полный цикл изготовления",
            title: <><span>Пескоструйная</span><br/>обработка</>,
            description: <>Обработка металлических изделий<br/>от коррозии и окалин</>,
            image: sandBlasting,
            imageAlt: "sandblasting"
        }, {
            descriptionTwo: "Полный цикл изготовления",
            title: <><span>Изготовление</span><br/>закладных и<br/>опоры освещения</>,
            description: "Услуга по изготовлению надежных опор освещения и качественных закладных",
            image: lightSupport,
            imageAlt: "light support"
        }, {
            descriptionTwo: "Полный цикл изготовления",
            title: <><span>Резка</span><br/>металлических<br/>труб</>,
            description: "Осуществляем резку металлических материалов различных диаметров",
            image: cutting,
            imageAlt: "cutting"
        }, {
            descriptionTwo: "Полный цикл изготовления",
            title: <><span>Гибка</span><br/>металлоизделий</>,
            description: "Формирование металлических изделий с помощью высокоточной техники гибки",
            image: flexible,
            imageAlt: "flexible"
        }
    ]

    // ловим левую кнопку
    useEffect(() => {
        const leftArrowElement = document.querySelectorAll("div.firstCarousel .swiper-button-prev")

        if (leftArrowElement.length > 0) {
            // @ts-ignore
            setLeftButtonDom({
                page: "main",
                leftButtonDom: leftArrowElement[0]
            });
        }

        // Очистка при размонтировании компонента
        return () => {
            setLeftButtonDom({
                page: "main",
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
                page: "main",
                rightButtonDom: rightArrowElement[0]
            });
        }

        // Очистка при размонтировании компонента
        return () => {
            setRightButtonDom({
                page: "main",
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
            page: "main",
            slideIndex: slide
        })
    }

    // после поимки текущего слайда, прослушиваем изменения карусели и хватаем index текущего слайда
    useEffect(() => {
        if (isActiveSlideElement != null) {
            // @ts-ignore
            const countSlides = isActiveSlideElement.querySelectorAll("div.swiper-slide").length
            setAmountSlides({
                page: "main",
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
    return <SectionFirst slidesItems={slidesItems} currentSlideIndex={Number(currentSlideIndex) + 1}
        // @ts-ignore
                         amountSlides={amountSlides} handleClickArrow={handleClickArrow}
                         rightArrowElement={rightButtonDom}
                         leftArrowElement={leftButtonDom}/>
}

const mapStateToProps = (state: RootState) => {
    return {
        currentSlideIndex: state.carouselInfoRangeOfServicesReducer.pages["main"].currentSlideIndex,
        amountSlides: state.carouselInfoRangeOfServicesReducer.pages["main"].amountSlides,
        leftButtonDom: state.carouselInfoRangeOfServicesReducer.pages["main"].leftButtonDom,
        rightButtonDom: state.carouselInfoRangeOfServicesReducer.pages["main"].rightButtonDom
    }
}

const mapDispatchToProps = {
    setSlideIndex,
    setAmountSlides,
    setLeftButtonDom,
    setRightButtonDom
}

export default connect(mapStateToProps, mapDispatchToProps)(SectionFirstContainer);