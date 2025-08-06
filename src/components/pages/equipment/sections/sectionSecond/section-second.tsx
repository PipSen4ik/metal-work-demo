import React from 'react';
import sectionSecondCss from "./section-secondCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";
import Image from "next/image";

import lasercut from "@/assets/images/pages/equipment/sectionSecond/lasercut.png"
import bending from "@/assets/images/pages/equipment/sectionSecond/bending.png"
import pipecut from "@/assets/images/pages/equipment/sectionSecond/pipecut.png"
import pipebending from "@/assets/images/pages/equipment/sectionSecond/pipebending.png"

const SectionSecond = () => {
    return <section className={sectionSecondCss.colorBCG}>
        <BordersMainLayout>
            <div className={sectionSecondCss.title}>
                <h1>Каталог</h1>
                <p>МеталВорк</p>
            </div>
            <div className={sectionSecondCss.catalog}>
                <ul className={sectionSecondCss.type}>
                    <li className={sectionSecondCss.type1}>
                        <h2>Лазерный станок</h2>
                        <div className={sectionSecondCss.image}>
                            <Image src={lasercut} alt={"Лазерынй станок"}/>
                        </div>
                    </li>
                    <li className={sectionSecondCss.type2}>
                        <h2>Листогиб</h2>
                        <div className={sectionSecondCss.image}>
                            <Image src={bending} alt={"Листогиб"}/>
                        </div>
                    </li>
                    <li className={sectionSecondCss.type3}>
                        <h2>Труборез</h2>
                        <div className={sectionSecondCss.image}>
                            <Image src={pipecut} alt={"Труборез"}/>
                        </div>
                    </li>
                    <li className={sectionSecondCss.type4}>
                        <h2>Трубогиб</h2>
                        <div className={sectionSecondCss.image}>
                            <Image src={pipebending} alt={"Трубогиб"}/>
                        </div>
                    </li>
                </ul>
            </div>
        </BordersMainLayout>
    </section>
}

export default SectionSecond;