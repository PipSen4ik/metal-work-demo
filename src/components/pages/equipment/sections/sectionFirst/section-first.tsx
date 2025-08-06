import React from 'react';
import Image from "next/future/image"
import sectionFirst from "./section-firstCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";

import icon from "@/assets/images/pages/equipment/sectionFirst/icon.svg"

const SectionFirst = () => {
    return <section className={sectionFirst.colorBCG}>
        <BordersMainLayout>
            <div className={sectionFirst.wrapper}>
                <div className={sectionFirst.title}>
                    <h2>
                        ООО «<span>МеталВорк</span>» - <br/>инжиниринговая компания<br/>полного цикла
                    </h2>
                </div>
                <div className={sectionFirst.description}>
                    <p>Мы предлагаем оперативные решения по поставке, монтажу<br/>и обслуживанию промышленного
                        оборудования,
                        включая<br/>лазерные станки, листогибы, труборезы и трубогибы, в<br/>Москве, Московской области
                        и
                        прилегающих регионах.
                    </p>
                </div>
                <div className={sectionFirst.icon}>
                    <Image src={icon} alt={"icon"}/>
                </div>
            </div>
        </BordersMainLayout>
    </section>
}

export default SectionFirst;