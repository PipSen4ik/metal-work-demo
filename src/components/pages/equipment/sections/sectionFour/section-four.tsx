import React from 'react';
import Image from "next/future/image";
import sectionFour from "./section-fourCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";

import icon from "@/assets/images/pages/rolled-metal/sectionFirst/icon.svg";


const SectionFour = () => {
    return <section className={sectionFour.colorBCGAndIMAGE}>
        <BordersMainLayout>
            <div className={sectionFour.wrapper}>
                <div className={sectionFour.title}>
                    <h2>
                        Сервис
                    </h2>
                </div>
                <ul className={sectionFour.list}>
                    <li>
                        <div>
                            <h3>Настройка оборудования</h3>
                        </div>
                        <div>
                            <p>Полная установка оборудования и ввод в эксплуатацию</p>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>Обучение сотрудников</h3>
                        </div>
                        <div>
                            <p>Проводим обучение ваших сотрудников</p>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>Техническая поддержка</h3>
                        </div>
                        <div>
                            <p>Оперативное решение вопросов диагностики, консультации</p>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>Гарантийное обслуживание</h3>
                        </div>
                        <div>
                            <p>Техническое обслуживание и ремонт в гарантийный период</p>
                        </div>
                    </li>
                </ul>
                <div className={sectionFour.description}>
                    <Image src={icon} alt={"icon"}/>
                    <p>В процессе работы покажем — на что обратить особое<br/>внимание при настройке станка, настройке
                        реза,
                        как<br/>правильно регулировать и настраивать головку,<br/>замене расходных материалов.</p>
                </div>
            </div>
        </BordersMainLayout>
    </section>
}

export default SectionFour;