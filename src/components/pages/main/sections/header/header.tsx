import React from 'react';
import Image from "next/future/image"
import headerCss from "./headerCss.module.scss"

import placeImage from "@/assets/images/pages/main/header/place.svg";
import timeImage from "@/assets/images/pages/main/header/time.svg";
import moneyImage from "@/assets/images/pages/main/header/money.svg";

import BordersMainLayout from '@/layouts/borders-main';

type propTypes = {
    hyphen: boolean
}

const Header: React.FC<propTypes> = ({hyphen}) => {
    return <header className={headerCss.imageBCG}>
        <BordersMainLayout>
            <h1 className={headerCss.title}><span>Полный цикл</span> изготовления
                металлоконс{!hyphen ? <>&shy;</> : <></>}тру{hyphen ? <>&shy;</> : <></>}кций</h1>
            <p className={headerCss.description}>
                <span>От идеи до воплощения</span> - наша команда предлагает полное решение, охватывающее все аспекты
                вашего
                проекта. Мы обеспечим вас всем необходимым, начиная от разработки чертежей и заканчивая доставкой
                конструкций на ваш объект.
            </p>
            <ul className={headerCss.listDescription}>
                <li className={headerCss.delivery}>
                    <h2>Доставка</h2>
                    <div>
                        <div>
                            <Image alt={"place"} src={placeImage}/>
                        </div>
                        <div>
                            <p>По всей России</p>
                        </div>
                    </div>
                </li>
                <li className={headerCss.productionMode}>
                    <h2>Режим производства</h2>
                    <div>
                        <div>
                            <Image alt={"time"} src={timeImage}/>
                        </div>
                        <div>
                            <p>24 на 7</p>
                        </div>
                    </div>
                </li>
                <li className={headerCss.minOrderAmount}>
                    <h2>Минимальная сумма заказа</h2>
                    <div>
                        <div>
                            <Image alt={"money"} src={moneyImage}/>
                        </div>
                        <div>
                            <p>5 000 Р</p>
                        </div>
                    </div>
                </li>
            </ul>
        </BordersMainLayout>
    </header>
}

export default Header;
