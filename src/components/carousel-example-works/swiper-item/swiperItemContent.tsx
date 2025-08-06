import React from 'react';
import swiperItemContetntCss from "./swiperItemContentCss.module.scss"
import Image, {StaticImageData} from "next/future/image"

type propTypes = {
    image: StaticImageData,
    imageAlt: string
}

const SwiperItemContent: React.FC<propTypes> = ({image, imageAlt}) => {
    return <div className={swiperItemContetntCss.item}>
        <div className={swiperItemContetntCss.image}>
            <Image src={image} alt={imageAlt}/>
        </div>
    </div>
}

export default SwiperItemContent;
