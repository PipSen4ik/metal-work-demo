import React from 'react';
import sectionSecondCss from "./section-secondCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";
import Image from "next/image";

import sheet from "@/assets/images/pages/rolled-metal/sectionSecond/sheet.png"
import pipe from "@/assets/images/pages/rolled-metal/sectionSecond/pipe.png"
import beams from "@/assets/images/pages/rolled-metal/sectionSecond/beams.png"
import fittungs from "@/assets/images/pages/rolled-metal/sectionSecond/fittungs.png"
import tape from "@/assets/images/pages/rolled-metal/sectionSecond/tape.png"

const SectionSecond = () => {
    return <section className={sectionSecondCss.colorBCG}>
        <BordersMainLayout>
            <div className={sectionSecondCss.title}>
                <h1>Каталог</h1>
                <p>МеталВорк</p>
            </div>
            <div className={sectionSecondCss.catalog}>
                <ul className={sectionSecondCss.material}>
                    <li>
                        <p>Сталь</p>
                    </li>
                    <li>
                        <p>Нержавейка</p>
                    </li>
                    <li>
                        <p>Алюминий</p>
                    </li>
                    <li>
                        <p>Медь</p>
                    </li>
                    <li>
                        <p>Бронза</p>
                    </li>
                </ul>
                <ul className={sectionSecondCss.type}>
                    <li className={sectionSecondCss.type1}>
                        <h2>Листовой прокат</h2>
                        <div className={sectionSecondCss.image}>
                            <Image src={sheet} alt={"Листовой прокат"}/>
                        </div>
                    </li>
                    <li className={sectionSecondCss.type2}>
                        <h2>Трубный прокат</h2>
                        <div className={sectionSecondCss.image}>
                            <Image src={pipe} alt={"Трубный прокат"}/>
                        </div>
                    </li>
                    <li className={sectionSecondCss.type3}>
                        <h2>Фасонный прокат</h2>
                        <div className={sectionSecondCss.image}>
                            <Image src={beams} alt={"Фасонный прокат"}/>
                        </div>
                    </li>
                    <li className={sectionSecondCss.type4}>
                        <h2>Сортовой прокат</h2>
                        <div className={sectionSecondCss.image}>
                            <Image src={fittungs} alt={"Сортовой прокат"}/>
                        </div>
                    </li>
                    <li className={sectionSecondCss.type5}>
                        <h2>Лента<br/>металлическая</h2>
                        <div className={sectionSecondCss.image}>
                            <Image src={tape} alt={"Лента металлическая"}/>
                        </div>
                    </li>
                </ul>
            </div>
        </BordersMainLayout>
    </section>
}

export default SectionSecond;