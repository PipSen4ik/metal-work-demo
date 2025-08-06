import React from 'react';
import Image from "next/future/image"
import BordersMainLayout from "@/layouts/borders-main";
import sectionSix from "./section-sixCss.module.scss"

import map from "@/assets/images/pages/main/sectionSix/map.svg"

export const SectionSix = () => {
    return <section className={sectionSix.colorBCG}>
        <BordersMainLayout>
            <div className={sectionSix.wrapper}>
                <div className={sectionSix.title}>
                    <h2>
                        <span>Доставляем</span><br/>по россии
                    </h2>
                </div>
                <div className={sectionSix.imgMap}>
                    <Image src={map} alt={"map"}/>
                </div>
            </div>
        </BordersMainLayout>
    </section>
}