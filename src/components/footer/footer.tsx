import React from 'react';
import Image from "next/future/image"
import footerCss from "./footerCss.module.scss"

import listImage from "@/assets/images/general/listImage.svg";

import BordersMainLayout from "@/layouts/borders-main";
import Feedback from "@/components/feedback-form/feedback";
import YandexMapContainer from "@/components/map/yandexMapContainer";

type propTypes = {
    handleClickToTop: () => void;
}

const Footer: React.FC<propTypes> = ({handleClickToTop}) => {
    return <footer id={"contactForm"} className={footerCss.colorBCG}>
        <div className={`${footerCss.imageBCG} ${footerCss.footerTOP}`}>
            <BordersMainLayout>
                <div className={footerCss.title}>
                    <p>Обсудите ваш проект</p>
                    <p>с нашим инженером</p>
                </div>
                <div className={footerCss.description}>
                    <ul>
                        <li>
                            <div>
                                <Image alt={"list image"} src={listImage}/>
                            </div>
                            <div>
                                <p>Подробнее расскажет о всех стадиях от проектирования до доставки</p>
                            </div>
                        </li>
                        <li>
                            <div>
                                <Image alt={"list image"} src={listImage}/>
                            </div>
                            <div>
                                <p>Предложит более гибкие финансовые условия</p>
                            </div>
                        </li>
                        <li>
                            <div>
                                <Image alt={"list image"} src={listImage}/>
                            </div>
                            <div>
                                <p>Организует посещение производства</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className={footerCss.form}>
                    <Feedback/>
                </div>
            </BordersMainLayout>
        </div>
        <div className={footerCss.footerMID}>
            <YandexMapContainer/>
            <div className={footerCss.info}>
                <ul>
                    <li>
                        <div>
                            <p>Адрес:</p>
                        </div>
                        <div>
                            <a href={"https://yandex.ru/maps/-/CDv2FKLT"}
                               target={"_blank"}>
                                <p>МО, гранитная, 3</p>
                            </a>
                        </div>
                    </li>
                    <li>
                        <div>
                            <p>Режим работы:</p>
                        </div>
                        <div>
                            <p>ПН-ПТ с <span>9:00</span> до <span>18:00</span></p>
                        </div>
                    </li>
                    <li>
                        <div>
                            <p>Телефон:</p>
                        </div>
                        <div>
                            <a href={"tel:+79999999999"}>
                                <p>+7 (999) 999-99-99</p>
                            </a>
                        </div>
                    </li>
                    <li>
                        <div>
                            <p>Электронная почта:</p>
                        </div>
                        <div>
                            <a href={"mailto:test@mail.ru"}>
                                <p>test@mail.ru</p>
                            </a>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
        <div className={footerCss.colorBCG}>
            <BordersMainLayout>
                <div className={footerCss.footerBOTTOM}>
                    <div onClick={handleClickToTop}>
                        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="10" cy="10" r="9.6875" transform="rotate(-90 10 10)" stroke="#F05841"
                                    strokeWidth="0.625"/>
                            <path d="M5.41699 12.5003L10.0003 6.66699L14.5837 12.5003" stroke="#F05841"
                                  strokeWidth="0.833333"/>
                        </svg>
                    </div>
                    <div>
                        <p>© 2023-2024 МеталВорк. Все права защищены</p>
                    </div>
                </div>
            </BordersMainLayout>
        </div>
    </footer>
}

export default Footer;
