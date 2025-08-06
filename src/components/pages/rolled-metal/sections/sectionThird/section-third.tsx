import React from 'react';
import Image from "next/future/image"

import sectionThird from "./section-thirdCss.module.scss"
import posterImg from "@/assets/images/pages/rolled-metal/sectionThird/bcg.jpg"
import listImg from "@/assets/images/general/listImage.svg"

const SectionThird = () => {
    return <section className={sectionThird.BCGAndIMAGE}>
        <video poster={posterImg.src} autoPlay playsInline loop muted>
            <source src={"/videos/video2.mp4"} type="video/mp4"/>
        </video>
        <Image src={listImg} alt={"list image"}/>
    </section>
}

export default SectionThird;