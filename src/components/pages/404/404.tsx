import React from "react";
import Link from "next/link"
import Image from "next/future/image"
import error404Css from "./404.module.scss";

import logo from "@/assets/images/general/logo.svg"

const Custom404 = () => {
    return <section className={error404Css.BCG}>
        <div className={error404Css.wrapper}>
            <div className={error404Css.logo}>
                <Image src={logo} alt={"logo"}/>
            </div>
            <h2>404</h2>
            <p>Страница не найдена или больше не сущетсвует</p>
            <Link href={"/"}>
                <button type={"button"}>На главную</button>
            </Link>
        </div>
    </section>
}

export default Custom404;
