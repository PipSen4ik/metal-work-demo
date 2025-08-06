import React from 'react';
import swiperItemContetntCss from "./swiperItemContentCss.module.scss"
import Image, {StaticImageData} from "next/image"

type propTypes = {
    descriptionTwo: string,
    title: string | JSX.Element,
    description: string | JSX.Element,
    image: StaticImageData,
    imageAlt: string
}

const SwiperItemContent: React.FC<propTypes> = ({descriptionTwo, title, description, image, imageAlt}) => {
    return <div className={swiperItemContetntCss.item}>
        <h3>{descriptionTwo}</h3>
        <div>
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
        <div className={swiperItemContetntCss.image}>
            <Image src={image} alt={imageAlt}/>
        </div>
    </div>
}

export default SwiperItemContent;
