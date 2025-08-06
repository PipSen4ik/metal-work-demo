import React from 'react';
import Image from "next/future/image";
import sectionFour from "./section-fourCss.module.scss"
import BordersMainLayout from "@/layouts/borders-main";

import production from "@/assets/images/pages/rolled-metal/sectionFour/production.svg"
import endurance from "@/assets/images/pages/rolled-metal/sectionFour/endurance.svg"
import delivery from "@/assets/images/pages/rolled-metal/sectionFour/delivery.svg"
import client from "@/assets/images/pages/rolled-metal/sectionFour/client.svg"
import icon from "@/assets/images/pages/rolled-metal/sectionFirst/icon.svg";


const SectionFour = () => {
    return <section className={sectionFour.colorBCGAndIMAGE}>
        <BordersMainLayout>
            <div className={sectionFour.wrapper}>
                <div className={sectionFour.title}>
                    <h2>
                        Почему <span>с нами</span><br/>выгодно работать
                    </h2>
                </div>
                <ul className={sectionFour.list}>
                    <li>
                        <div>
                            <h3>Собственное производство</h3>
                        </div>
                        <div>
                            <Image src={production} alt={"Производство"}/>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>Износостойкое оборудование</h3>
                        </div>
                        <div>
                            <Image src={endurance} alt={"Износостойкость"}/>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>Доставка по всей России</h3>
                        </div>
                        <div>
                            <Image src={delivery} alt={"Доставка"}/>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>Постоянные клиенты</h3>
                        </div>
                        <div>
                            <Image src={client} alt={"Клиент"}/>
                        </div>
                    </li>
                </ul>
                <div className={sectionFour.description}>
                    <Image src={icon} alt={"icon"}/>
                    <p>На нашем складе представлено <span>более 500</span><br/>наименований продукции разных марок<br/>стали
                        и размеров.</p>
                </div>
            </div>
        </BordersMainLayout>
    </section>
}

export default SectionFour;