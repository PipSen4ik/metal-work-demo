import React from 'react';
import Image from "next/future/image"
import sectionSeven from "./section-sevenCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";

import rate from "@/assets/images/pages/main/sectionSeven/rate.svg"
import polymetal from "@/assets/images/pages/main/sectionSeven/polymetal.svg"
import mdmLite from "@/assets/images/pages/main/sectionSeven/мдм-лайт.svg"
import capoc from "@/assets/images/pages/main/sectionSeven/capoc.svg"
import amira from "@/assets/images/pages/main/sectionSeven/amira.svg"
import specmetal from "@/assets/images/pages/main/sectionSeven/спецметалл.svg"
import brytelek from "@/assets/images/pages/main/sectionSeven/брайтэлек.svg"

const SectionSeven = () => {
    return <section className={sectionSeven.colorBCG}>
        <BordersMainLayout>
            <div className={sectionSeven.wrapper}>
                <div className={sectionSeven.title}>
                    <h2>
                        Наши <span>партнеры</span>
                    </h2>
                </div>
                <div className={sectionSeven.rate}>
                    <a href={"https://yandex.ru/maps/-/CDv2FKLT"} target={"_blank"}>
                        <Image src={rate} alt={"rate"}/>
                    </a>
                </div>
                <ul className={sectionSeven.list}>
                    <li className={sectionSeven.item}>
                        <Image src={polymetal} alt={"polymetal"}/>
                    </li>
                    <li className={sectionSeven.item}>
                        <Image src={mdmLite} alt={"mdmLite"}/>
                    </li>
                    <li className={sectionSeven.item}>
                        <Image src={capoc} alt={"capoc"}/>
                    </li>
                    <li className={sectionSeven.item}>
                        <Image src={amira} alt={"amira"}/>
                    </li>
                    <li className={sectionSeven.item}>
                        <Image src={specmetal} alt={"specmetal"}/>
                    </li>
                    <li className={sectionSeven.item}>
                        <Image src={brytelek} alt={"brytelek"}/>
                    </li>
                </ul>
            </div>
        </BordersMainLayout>
    </section>
}

export default SectionSeven;