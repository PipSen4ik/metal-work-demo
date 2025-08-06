import React from 'react';
import Image from "next/future/image"

import sectionFour from "./section-fourCss.module.scss"
import posterImg from "@/assets/images/pages/main/sectionFour/bcg.png"
import listImg from "@/assets/images/general/listImage.svg"

const SectionFour = () => {
    return <section className={sectionFour.BCGAndIMAGE}>
        <video poster={posterImg.src} autoPlay playsInline loop muted>
            <source src={"/videos/video.mp4"} type="video/mp4"/>
        </video>
        <Image src={listImg} alt={"list image"}/>
    </section>
}

export default SectionFour;