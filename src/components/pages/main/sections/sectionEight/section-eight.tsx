import React from 'react';
import sectionEightCss from "./section-eightCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";
import SwiperCustom from "@/components/carousel-info-range-of-services/swiperCustom";

type propTypes = {
    slidesItems: Array<JSX.Element>,
    currentSlideIndex: number,
    amountSlides: number | null,
    handleClickArrow: (arg0: Element | null) => void,
    leftArrowElement: Element | null,
    rightArrowElement: Element | null
}

const SectionEight: React.FC<propTypes> = ({
                                               slidesItems,
                                               currentSlideIndex,
                                               amountSlides,
                                               handleClickArrow,
                                               leftArrowElement,
                                               rightArrowElement
                                           }) => {
    return <section className={sectionEightCss.colorBCG}>
        <BordersMainLayout>
            <div className={sectionEightCss.titleAndArrows}>
                <div className={sectionEightCss.title}>
                    <h1>Примеры работ</h1>
                    <p>МеталВорк</p>
                </div>
                <div className={sectionEightCss.arrowsForSwiper}>
                    <div className={sectionEightCss.amountSlides}>
                        <p>{`${currentSlideIndex} / ${amountSlides}`}</p>
                    </div>
                    <svg onClick={() => {
                        handleClickArrow(leftArrowElement)

                    }} viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="13" cy="13" r="12.4583" stroke="#F05841" strokeWidth="1.08333"/>
                        <path d="M16.2503 7.04175L8.66699 13.0001L16.2503 18.9584" stroke="#F05841"
                              strokeWidth="1.08333"/>
                    </svg>
                    <svg onClick={() => {
                        handleClickArrow(rightArrowElement)
                    }} viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="13" cy="13" r="12.4583" stroke="#F05841" strokeWidth="1.08333"/>
                        <path d="M9.74967 7.04175L17.333 13.0001L9.74967 18.9584" stroke="#F05841"
                              strokeWidth="1.08333"/>
                    </svg>

                </div>
            </div>
        </BordersMainLayout>
        <div className={sectionEightCss.swiper}>
            <SwiperCustom slides={slidesItems} classname={"secondCarousel"}/>
        </div>
    </section>
}

export default SectionEight;