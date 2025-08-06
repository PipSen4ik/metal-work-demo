import React from 'react';
import Image, {StaticImageData} from "next/future/image"
import sectionSecondCss from "./section-secondCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";

import arrowLeft from "@/assets/images/pages/main/sectionSecond/leftArrow.svg"
import arrowRight from "@/assets/images/pages/main/sectionSecond/rightArrow.svg"

import ListIcons from "@/components/list-with-icons/listIcons";

type propTypes = {
    title: string | JSX.Element,
    image: StaticImageData,
    imageAlt: string,
    listTitle: string,
    listItemsMain: Array<JSX.Element>,
    listItemsAdd: Array<JSX.Element>,
    handleClickArrow: (arg0: Element | null) => void,
    leftArrowElement: Element | null,
    rightArrowElement: Element | null,
    listDots: Array<JSX.Element>,
    onClickSlideToFeedBack: () => void
}

const SectionSecond: React.FC<propTypes> = ({
                                                title,
                                                image,
                                                imageAlt,
                                                listTitle,
                                                listItemsMain,
                                                listItemsAdd,
                                                handleClickArrow,
                                                leftArrowElement,
                                                rightArrowElement,
                                                listDots,
                                                onClickSlideToFeedBack
                                            }) => {
    return <section className={sectionSecondCss.colorBCG}>
        <BordersMainLayout>
            <div className={sectionSecondCss.changingBlock}>
                <div className={sectionSecondCss.firstBlock}>
                    <div className={sectionSecondCss.img}>
                        <Image src={image} alt={imageAlt}/>
                    </div>
                    <div className={sectionSecondCss.dots}>
                        <Image onClick={() => {
                            handleClickArrow(leftArrowElement)
                        }} className={sectionSecondCss.leftArrow} src={arrowLeft} alt={"arrow left"}/>
                        <div className={sectionSecondCss.wrapperDots}>
                            {listDots}
                        </div>
                        <Image onClick={() => {
                            handleClickArrow(rightArrowElement)
                        }} className={sectionSecondCss.rightArrow} src={arrowRight} alt={"arrow right"}/>
                    </div>
                </div>
                <div className={sectionSecondCss.secondBlock}>
                    <div className={sectionSecondCss.title}>
                        <h2>
                            {title}
                        </h2>
                    </div>
                    <div className={sectionSecondCss.list}>
                        <ListIcons listTitle={listTitle} listItemsMain={listItemsMain} listItemsAdd={listItemsAdd}/>
                    </div>
                    <button onClick={onClickSlideToFeedBack} type={"button"}>Оставить заявку</button>
                </div>
            </div>
        </BordersMainLayout>
    </section>
}

export default SectionSecond;