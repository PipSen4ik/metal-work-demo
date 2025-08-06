import React from 'react';
import Image from "next/future/image"
import sectionFirst from "./section-firstCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";

import icon from "@/assets/images/pages/rolled-metal/sectionFirst/icon.svg"

const SectionFirst = () => {
    return <section className={sectionFirst.colorBCG}>
        <BordersMainLayout>
            <div className={sectionFirst.wrapper}>
                <div className={sectionFirst.title}>
                    <h2>
                        Мы предоставляем<br/><span>металлопрокат</span> для возведения<br/>жилых монолитных домов,<br/>промышленных
                        сооружений<br/>и металлических конструкций
                    </h2>
                </div>
                <div className={sectionFirst.description}>
                    <Image src={icon} alt={"icon"}/>
                    <p>Работаем как с оптовыми так<br/>и с розничными заказчиками,<br/>принимаем заказы от 1 изделия.
                    </p>
                </div>
            </div>
        </BordersMainLayout>
    </section>
}

export default SectionFirst;