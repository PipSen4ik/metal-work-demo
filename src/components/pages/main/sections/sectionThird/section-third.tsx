import React from 'react';
import sectionThird from "./section-thirdCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";

const SectionThird = () => {
    return <section className={sectionThird.colorBCGAndIMAGE}>
        <BordersMainLayout>
            <div className={sectionThird.wrapper}>
                <div className={sectionThird.title}>
                    <h2>
                        <span>О нас</span><br/>в цифрах
                    </h2>
                </div>
                <ul className={sectionThird.list}>
                    <li>
                        <div>
                            <h3>{">10"}<br/>млн м<sup>2</sup></h3>
                        </div>
                        <div>
                            <p>Покрасочных работ</p>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>{">50 000"}</h3>
                        </div>
                        <div>
                            <p>Тонн отгруженного материала</p>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>{">2 500"}</h3>
                        </div>
                        <div>
                            <p>Выполненных проектов</p>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>{">5"}</h3>
                        </div>
                        <div>
                            <p>Лет успешной работы</p>
                        </div>
                    </li>
                </ul>
                <h4 className={sectionThird.spotTitle}><span>Цех располагается на</span> производственной
                    площади: <span>3000м<sup>2</sup></span></h4>
                <p className={sectionThird.spotText}>Наш цех располагается на производственной площади
                    в <span>3000м<sup>2</sup></span>. Благодаря эффективной организации работы <span>24/7</span> и
                    налаженных производственных процессов мы можем выпускать <span>до 900 тонн</span> металлических
                    конструкций ежемесячно.</p>
                <h4 className={sectionThird.qualityTitle}><span>Современная техника</span> для превосходного качества
                </h4>
                <p className={sectionThird.qualityText}>У нас в наличии современное оборудование, такое как <span>лазерные станки,
                труборез, камераполимеризационные печи и трубогиб</span>. Это обеспечивает высокую точность и
                    эффективность в
                    производстве, гарантируя высокое качество нашей продукции.</p>
            </div>
        </BordersMainLayout>
    </section>
}

export default SectionThird;