import React, {useEffect, useState} from 'react';
import {SwiperSlide} from "swiper/react";
import {connect} from "react-redux";
import {setAmountSlides, setSlideIndex} from "@/redux-toolkit/carouselExampleWorks/carouselExampleWorks-slice";
import {RootState} from "@/redux-toolkit/redux-store";
import SectionEight from "@/components/pages/main/sections/sectionEight/section-eight";

import SwiperItem from "@/components/carousel-example-works/swiper-item/swiperItemContent";

import first from "@/assets/images/pages/main/sectionEight/1.jpg"
import third from "@/assets/images/pages/main/sectionEight/3.jpg"
import four from "@/assets/images/pages/main/sectionEight/4.jpg"
import five from "@/assets/images/pages/main/sectionEight/5.jpg"
import six from "@/assets/images/pages/main/sectionEight/6.jpg"
import seven from "@/assets/images/pages/main/sectionEight/7.jpg"
import nine from "@/assets/images/pages/main/sectionEight/9.jpg"
import ten from "@/assets/images/pages/main/sectionEight/10.jpg"
import eleven from "@/assets/images/pages/main/sectionEight/11.jpg"
import twelve from "@/assets/images/pages/main/sectionEight/12.jpg"


// @ts-ignore
const SectionEightContainer = ({setSlideIndex, setAmountSlides, amountSlides, currentSlideIndex}) => {
    const [isPrevButtonElement, setActivePrevButton] = useState(null);
    const [isNextButtonElement, setActiveNextButton] = useState(null);
    const [isActiveSlideElement, setActiveNextSlide] = useState(null);

    const slides = [
        {
            image: first,
            imageAlt: "first"
        }, {
            image: third,
            imageAlt: "third"
        }, {
            image: four,
            imageAlt: "four"
        }, {
            image: five,
            imageAlt: "five"
        }, {
            image: six,
            imageAlt: "six"
        }, {
            image: seven,
            imageAlt: "seven"
        }, {
            image: nine,
            imageAlt: "nine"
        }, {
            image: ten,
            imageAlt: "ten"
        }, {
            image: eleven,
            imageAlt: "eleven"
        }, {
            image: twelve,
            imageAlt: "twelve"
        }
    ]

    // ловим левую кнопку
    useEffect(() => {
        const leftArrowElement = document.querySelectorAll("div.secondCarousel .swiper-button-prev")

        if (leftArrowElement.length > 0) {
            // @ts-ignore
            setActivePrevButton(leftArrowElement[0]);
        }

        // Очистка при размонтировании компонента
        return () => {
            setActivePrevButton(null);
        };
    }, []);

    // ловим правую кнопку
    useEffect(() => {
        const rightArrowElement = document.querySelectorAll("div.secondCarousel .swiper-button-next")

        if (rightArrowElement.length > 0) {
            // @ts-ignore
            setActiveNextButton(rightArrowElement[0]);
        }

        // Очистка при размонтировании компонента
        return () => {
            setActiveNextButton(null);
        };
    }, []);

    // ловим текущий слайд
    useEffect(() => {
        const activeSlideElement = document.querySelectorAll("div.secondCarousel div.swiper-wrapper")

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
                    const targetClass = "swiper-slide swiper-slide-active"
                    if (record) {
                        // @ts-ignore
                        if (record.target.className == targetClass) {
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

    const handleClickArrow = (arrowElement: Element) => {
        // @ts-ignore
        arrowElement.click()
    }

    const slidesItems = slides.map((slide, index) => {
        return <SwiperSlide key={index}>
            <SwiperItem image={slide.image} imageAlt={slide.imageAlt}/>
        </SwiperSlide>
    })

    // @ts-ignore
    return <SectionEight slidesItems={slidesItems} currentSlideIndex={Number(currentSlideIndex) + 1}
                         amountSlides={amountSlides}
        // @ts-ignore
                         handleClickArrow={handleClickArrow}
                         rightArrowElement={isNextButtonElement}
                         leftArrowElement={isPrevButtonElement}/>
}

const mapStateToProps = (state: RootState) => {
    return {
        currentSlideIndex: state.carouselExampleWorksReducer.pages["main"].currentSlideIndex,
        amountSlides: state.carouselExampleWorksReducer.pages["main"].amountSlides
    }
}

const mapDispatchToProps = {
    setSlideIndex,
    setAmountSlides
}

export default connect(mapStateToProps, mapDispatchToProps)(SectionEightContainer);