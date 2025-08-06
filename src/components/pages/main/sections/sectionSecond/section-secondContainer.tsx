import React, {useEffect, useState} from 'react';
import {RootState} from "@/redux-toolkit/redux-store";
import {connect} from "react-redux";

import sectionSecondCss from "@/components/pages/main/sections/sectionSecond/section-secondCss.module.scss";

import SectionSecond from "@/components/pages/main/sections/sectionSecond/section-second";
import ListIconsItemMain from "@/components/list-with-icons/list-item/listIconsItemMain";
import ListIconsItemAdd from "@/components/list-with-icons/list-item/listIconsItemAdd";

import {handleClickArrow} from "@/components/carousel-info-range-of-services/help-functions";

import production from "@/assets/images/pages/main/sectionSecond/production.jpg"
import laserCutting from "@/assets/images/pages/main/sectionSecond/laserCutting.png"
import powderCoating from "@/assets/images/pages/main/sectionSecond/powderCoating.png"
import sandBlasting from "@/assets/images/pages/main/sectionSecond/sandBlasting.png"
import lightingSupports from "@/assets/images/pages/main/sectionSecond/lightingSupports.png"
import cuttingMetalPipes from "@/assets/images/pages/main/sectionSecond/cuttingMetalPipes.png"
import flexible from "@/assets/images/pages/main/sectionSecond/flexible.png"

import height from "@/assets/images/pages/main/sectionSecond/height.svg";
import width from "@/assets/images/pages/main/sectionSecond/width.svg";
import long from "@/assets/images/pages/main/sectionSecond/long.svg";
import accuracy from "@/assets/images/pages/main/sectionSecond/accuracy.svg";
import kg from "@/assets/images/pages/main/sectionSecond/kg.svg";
import listImage from "@/assets/images/general/listImage.svg"
import {useMediaQuery} from "react-responsive";


const listsInfo = {
    0: {
        title: <><span>Производство</span><br/>металлических<br/>конструкций</>,
        image: production,
        imageAlt: "production",
        listTitle: "От концепции до изготовления прототипов и массового производства, включая процесс окраски и сборки.",
        listItemsAddInfo: [
            {
                image: listImage,
                imageAlt: "list image",
                text: "Сварные металлические балки"
            },
            {
                image: listImage,
                imageAlt: "list image",
                text: "Ограждающие конструкции"
            }, {
                image: listImage,
                imageAlt: "list image",
                text: "Декоративные решётки"
            }, {
                image: listImage,
                imageAlt: "list image",
                text: "Конструкции каркасов зданий"
            }
        ]
    },
    1: {
        title: <><span>Лазерная резка</span><br/>металла</>,
        image: laserCutting,
        imageAlt: "laser cutting",
        listTitle: "Масксимальные параметры станка:",
        listItemsMainInfo: [
            {
                image: height,
                imageAlt: "height",
                text: "Толщина листа до 20 мм"
            },
            {
                image: width,
                imageAlt: "width",
                text: "Ширина листа до 2 м"
            },
            {
                image: long,
                imageAlt: "long",
                text: "Длина листа до 2 м"
            },
            {
                image: accuracy,
                imageAlt: "accuracy",
                text: "Точность 0,05 мм"
            }
        ],
        listItemsAddInfo: [
            {
                image: listImage,
                imageAlt: "list image",
                text: "Резка различных видов металлов: Сталь, Алюминий, Нержавейка, Цветной металл."
            }
        ]
    },
    2: {
        title: <><span>Порошковая</span><br/>покраска</>,
        image: powderCoating,
        imageAlt: "powder coating",
        listTitle: "Максимальный размер печи:",
        listItemsMainInfo: [
            {
                image: height,
                imageAlt: "height",
                text: "Высота печи 2,8 м"
            },
            {
                image: long,
                imageAlt: "long",
                text: "Длина печи 15 м"
            },
            {
                image: width,
                imageAlt: "width",
                text: "Ширина печи 1,8 м"
            },
            {
                image: kg,
                imageAlt: "kg",
                text: "Суммарная нагрузка 2,5 т"
            }
        ],
        listItemsAddInfo: [
            {
                image: listImage,
                imageAlt: "list image",
                text: "Предоставляем альтернативную услугу по жидкой покраске металлоизделий."
            },
            {
                image: listImage,
                imageAlt: "list image",
                text: "Имеем широкий спектр цветовой палитры RAL."
            },
            {
                image: listImage,
                imageAlt: "list image",
                text: "Технология позволяет получить различные поверхности: Металлик, Муар, Глянец, Шагрень, Мат, Антик и другие."
            }
        ]
    },
    3: {
        title: <><span>Пескоструйная</span><br/>обработка</>,
        image: sandBlasting,
        imageAlt: "sand blasting",
        listTitle: "Процесс пескоструйной обработки позволяет решить следующие задачи:",
        listItemsAddInfo: [
            {
                image: listImage,
                imageAlt: "list image",
                text: "Удалить с поверхности металлических деталей отслоившуюся окалину и следы коррозии;"
            },
            {
                image: listImage,
                imageAlt: "list image",
                text: "Дополнительно очистить поверхность металлических заготовок от различного типа декоративного покрытия, грязи и налета;"
            },
            {
                image: listImage,
                imageAlt: "list image",
                text: "Устранить жировые пленки с поверхности деталей перед проведением технических операций;"
            },
            {
                image: listImage,
                imageAlt: "list image",
                text: "Произвести окончательную обработку детали перед порошковой покраской."
            }
        ]
    },
    4: {
        title: <><span>Изготовление</span><br/>опор освещения<br/>и закладных</>,
        image: lightingSupports,
        imageAlt: "lighting supports",
        listTitle: "Возможность изготовления опор:",
        listItemsMainInfo: [
            {
                image: height,
                imageAlt: "height",
                text: "Высотой от 2м до 12м"
            },
            {
                image: long,
                imageAlt: "diameter",
                text: "Диаметр от 56мм до 273мм"
            },
            {
                image: kg,
                imageAlt: "kg",
                text: "Слой горячего цинкования"
            }
        ],
        listItemsAddInfo: [
            {
                image: listImage,
                imageAlt: "list image",
                text: "Возможность создания модульных опор освещения."
            },
            {
                image: listImage,
                imageAlt: "list image",
                text: "Изготовление консольных закладных различных форм и размеров. "
            }
        ]
    },
    5: {
        title: <><span>Резка</span><br/>металлических<br/>труб</>,
        image: cuttingMetalPipes,
        imageAlt: "cutting of metal pipes",
        listTitle: "Максимальный размер трубы:",
        listItemsMainInfo: [
            {
                image: height,
                imageAlt: "height",
                text: "Толщина стенки до 10 мм"
            },
            {
                image: long,
                imageAlt: "long",
                text: "Диаметр до 350 мм"
            }, {
                image: width,
                imageAlt: "width",
                text: "Длина до 12 м"
            },
            {
                image: kg,
                imageAlt: "kg",
                text: "Нагрузка лазера до 3 т"
            }
        ],
        listItemsAddInfo: [
            {
                image: listImage,
                imageAlt: "list image",
                text: "Мы осуществляем резку металлов различной степени прочности и диаметра."
            }
        ]
    },
    6: {
        title: <><span>Гибка</span><br/>металлоизделий</>,
        image: flexible,
        imageAlt: "flexible",
        listTitle: "Параметры листогиба",
        listItemsMainInfo: [
            {
                image: height,
                imageAlt: "height",
                text: "Толщина листа до 40 мм"
            }, {
                image: long,
                imageAlt: "long",
                text: "Длина гибки до 4050 мм"
            }, {
                image: accuracy,
                imageAlt: "accuracy",
                text: "Точность 0,05 мм"
            }, {
                image: kg,
                imageAlt: "kg",
                text: "Гибочное усилие до 220 т"
            }
        ],
        listItemsAddInfo: [
            {
                image: listImage,
                imageAlt: "list image",
                text: "Гибка различных видов металлов: Сталь, Алюминий, Нержавейка, Цветной металл."
            }, {
                image: listImage,
                imageAlt: "list image",
                text: "Осуществляем все типы гибки: V-образная, U-образная, Многоугловая."
            }
        ]
    }
}

// @ts-ignore
const SectionSecondContainer = ({currentSlideIndex, amountSlides, leftButtonDom, rightButtonDom}) => {
    const [isFeedBackElement, setFeedBackElement] = useState(null);
    const is768 = useMediaQuery({query: `(min-width: 768px)`});

    // @ts-ignore
    const title = listsInfo[currentSlideIndex]["title"]
    // @ts-ignore
    const image = listsInfo[currentSlideIndex]["image"]
    // @ts-ignore
    const imageAlt = listsInfo[currentSlideIndex]["imageAlt"]
    // @ts-ignore
    const listTitle = listsInfo[currentSlideIndex]["listTitle"]
    // @ts-ignore
    const listItemsMain = listsInfo[currentSlideIndex]["listItemsMainInfo"]?.map((item, index) => {
        return <ListIconsItemMain key={index} text={item.text} image={item.image} imageAlt={item.imageAlt}/>
    })

    // @ts-ignore
    const listItemsAdd = listsInfo[currentSlideIndex]["listItemsAddInfo"]?.map((item, index) => {
        return <ListIconsItemAdd key={index} text={item.text} image={item.image} imageAlt={item.imageAlt}/>
    })

    // @ts-ignore
    const listDots = Array.from(Array(amountSlides).keys())?.map((item, index) => {
        return (item == currentSlideIndex) ?
            <div key={index} className={[sectionSecondCss.dot, sectionSecondCss.curDot].join(" ")}/> :
            <div key={index} className={sectionSecondCss.dot}/>
    })

    // ловим feedback form
    useEffect(() => {
        const feedBackElement = document.querySelectorAll("footer[id=contactForm]")

        if (feedBackElement.length > 0) {
            // @ts-ignore
            setFeedBackElement(feedBackElement[0]);
        }

        // Очистка при размонтировании компонента
        return () => {
            setFeedBackElement(null);
        };
    }, []);

    // @ts-ignore
    function smoothScrollTo(target, duration) {
        const targetPosition = target.offsetTop - (is768 ? 77 : 89);
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const startTime = performance.now();

        // @ts-ignore
        function scrollAnimation(currentTime) {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            window.scrollTo(0, startPosition + distance * progress);

            if (progress < 1) {
                requestAnimationFrame(scrollAnimation);
            }
        }

        requestAnimationFrame(scrollAnimation);
    }

    const onClickSlideToFeedBack = () => {
        const duration = 500;
        smoothScrollTo(isFeedBackElement, duration);
    }

    // @ts-ignore
    return <SectionSecond title={title} image={image} imageAlt={imageAlt} listTitle={listTitle} listItemsMain={listItemsMain} listItemsAdd={listItemsAdd} rightArrowElement={rightButtonDom} leftArrowElement={leftButtonDom} handleClickArrow={handleClickArrow} listDots={listDots}
                          onClickSlideToFeedBack={onClickSlideToFeedBack}/>
}

// @ts-ignore
const mapStateToProps = (state: RootState) => {
    return {
        currentSlideIndex: state.carouselInfoRangeOfServicesReducer.pages["main"].currentSlideIndex,
        amountSlides: state.carouselInfoRangeOfServicesReducer.pages["main"].amountSlides,
        leftButtonDom: state.carouselInfoRangeOfServicesReducer.pages["main"].leftButtonDom,
        rightButtonDom: state.carouselInfoRangeOfServicesReducer.pages["main"].rightButtonDom
    }
}

// @ts-ignore
export default connect(mapStateToProps)(SectionSecondContainer);