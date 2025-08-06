import React from 'react';
import Image from "next/future/image"
import sectionFive from "./section-fiveCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";

import icon from "@/assets/images/pages/main/sectionFive/icon.svg"
import logo from "@/assets/images/pages/main/sectionFive/logo.svg"
import blueprint from "@/assets/images/pages/main/sectionFive/blueprint.svg"
import production from "@/assets/images/pages/main/sectionFive/production.svg"
import processing from "@/assets/images/pages/main/sectionFive/processing.svg"
import painting from "@/assets/images/pages/main/sectionFive/painting.svg"
import delivery from "@/assets/images/pages/main/sectionFive/delivery.svg"

const SectionFive = () => {
    return <section className={sectionFive.colorBCG}>
        <BordersMainLayout>
            <div className={sectionFive.wrapper}>
                <div className={sectionFive.title}>
                    <h2>
                        <span>На вас</span> работает<br/>команда<br/>профессионалов
                    </h2>
                </div>
                <div className={sectionFive.description}>
                    <Image src={icon} alt={"icon"}/>
                    <p>Наша команда понимает вашу отрасль, проявляет инициативу и помогает развивать ваш бизнес.</p>
                </div>
                <ul className={sectionFive.list}>
                    <li className={[sectionFive.item, sectionFive.itemTitle].join(" ")}>
                        <div>
                            <h3>Что мы<br/>делаем?</h3>
                        </div>
                        <Image src={logo} alt={"logo"}/>
                    </li>
                    <li className={sectionFive.item}>
                        <div>
                            <h3><span>01</span> Разработка чертежей</h3>
                        </div>
                        <div>
                            <p>Наша команда специалистов готова создать высококачественные чертежи, учитывая все ваши
                                требования и спецификации, чтобы обеспечить успешное выполнение проекта.</p>
                        </div>
                        <Image src={blueprint} alt={"blueprint"}/>
                    </li>
                    <li className={sectionFive.item}>
                        <div>
                            <h3><span>02</span> Изготовление конструкций</h3>
                        </div>
                        <div>
                            <p>Наши услуги по изготовлению конструкций гарантируют высокое качество и надежность каждого
                                изделия. Мы используем передовые технологии и профессиональный подход к созданию
                                конструкций.</p>
                        </div>
                        <Image src={production} alt={"production"}/>
                    </li>
                    <li className={sectionFive.item}>
                        <div>
                            <h3><span>03</span> Обработка металла</h3>
                        </div>
                        <div>
                            <p>Обработка металла у нас, обеспечивает высокое качество и точность каждой детали. Мы
                                готовы выполнить различные виды обработки металла: резку, сверление, гибку и другие
                                процессы.</p>
                        </div>
                        <Image src={processing} alt={"processing"}/>
                    </li>
                    <li className={sectionFive.item}>
                        <div>
                            <h3><span>04</span> Покраска изделий</h3>
                        </div>
                        <div>
                            <p>С применением качественных материалов и профессиональных техник мы обеспечиваем
                                равномерное и стойкое покрытие для вашего продукта.</p>
                        </div>
                        <Image src={painting} alt={"painting"}/>
                    </li>
                    <li className={sectionFive.item}>
                        <div>
                            <h3><span>05</span> Доставка</h3>
                        </div>
                        <div>
                            <p>Наша услуга доставки гарантирует оперативную и безопасную передачу вашего заказа. Мы
                                обеспечиваем надежную упаковку и точное исполнение сроков доставки.</p>
                        </div>
                        <Image src={delivery} alt={"delivery"}/>
                    </li>
                </ul>
            </div>
        </BordersMainLayout>
    </section>
}

export default SectionFive;