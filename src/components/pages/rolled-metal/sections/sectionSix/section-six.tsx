import React from 'react';
import sectionSix from "./section-sixCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";
import Image from "next/future/image";

import img1 from "@/assets/images/pages/rolled-metal/sectionSix/1.jpg"
import img2 from "@/assets/images/pages/rolled-metal/sectionSix/2.jpg"
import img3 from "@/assets/images/pages/rolled-metal/sectionSix/3.jpg"
import img4 from "@/assets/images/pages/rolled-metal/sectionSix/4.jpg"
import img5 from "@/assets/images/pages/rolled-metal/sectionSix/5.jpg"
import img6 from "@/assets/images/pages/rolled-metal/sectionSix/6.jpg"

const SectionSix = () => {
    return <section className={sectionSix.colorBCG}>
        <BordersMainLayout>
            <div className={sectionSix.wrapper}>
                <div className={sectionSix.title}>
                    <h2>
                        Фото <span>с отгрузок</span>
                    </h2>
                </div>
                <ul className={sectionSix.list}>
                    <li>
                        <Image src={img1} alt={"Фото 1"}/>
                    </li>
                    <li>
                        <Image src={img2} alt={"Фото 2"}/>
                    </li>
                    <li>
                        <Image src={img3} alt={"Фото 3"}/>
                    </li>
                    <li>
                        <Image src={img4} alt={"Фото 4"}/>
                    </li>
                    <li>
                        <Image src={img5} alt={"Фото 5"}/>
                    </li>
                    <li>
                        <Image src={img6} alt={"Фото 6"}/>
                    </li>
                </ul>
            </div>
        </BordersMainLayout>
    </section>
}

export default SectionSix;