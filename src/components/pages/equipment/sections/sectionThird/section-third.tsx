import React from 'react';
import sectionThirdCss from "./section-thirdCss.module.scss"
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

const SectionThird: React.FC<propTypes> = ({
                                               slidesItems,
                                               currentSlideIndex,
                                               amountSlides,
                                               handleClickArrow,
                                               leftArrowElement,
                                               rightArrowElement
                                           }) => {

    return <section className={sectionThirdCss.colorBCG}>
        <BordersMainLayout>
            <div className={sectionThirdCss.titleAndArrows}>
                <div className={sectionThirdCss.title}>
                    <h1>Комплектующие</h1>
                    <p>МеталВорк</p>
                </div>
                <div className={sectionThirdCss.arrowsForSwiper}>
                    <div className={sectionThirdCss.amountSlides}>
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
                <ul className={sectionThirdCss.material}>
                    <li>
                        <p>Лазерные головки</p>
                    </li>
                    <li>
                        <p>Роликовая система</p>
                    </li>
                    <li>
                        <p>Ламель</p>
                    </li>
                    <li>
                        <p>Подшипники</p>
                    </li>
                    <li>
                        <p>Поворотный ствол</p>
                    </li>
                    <li>
                        <p>Опорный блок</p>
                    </li>
                    <li>
                        <p>Шпиндель</p>
                    </li>
                    <li>
                        <p>Гидравлическая гайка</p>
                    </li>
                    <li>
                        <p>Стекла</p>
                    </li>
                </ul>
            </div>
        </BordersMainLayout>
        <div className={sectionThirdCss.swiper}>
            <SwiperCustom slides={slidesItems} classname={"firstCarousel"}/>
        </div>
    </section>
}

export default SectionThird;