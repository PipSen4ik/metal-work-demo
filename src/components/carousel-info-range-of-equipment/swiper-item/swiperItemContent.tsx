import React from 'react';
import swiperItemContetntCss from "./swiperItemContentCss.module.scss"
import Image, {StaticImageData} from "next/image"
import listImage from "@/assets/images/general/listImage.svg";

type propTypes = {
    descriptionTwo: string[],
    title: string | JSX.Element,
    description: string | JSX.Element,
    image: StaticImageData,
    imageAlt: string
}

const SwiperItemContent: React.FC<propTypes> = ({descriptionTwo, title, description, image, imageAlt}) => {
    const slidesItems = descriptionTwo.map((point, index) => {
            return <li key={index}>
                <Image src={listImage} alt={"listImage"}/>
                <p>{point}</p>
            </li>
        }
    )

    return <div className={swiperItemContetntCss.item}>
        <div>
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
        <ul>
            {slidesItems}
        </ul>
        <div className={swiperItemContetntCss.image}>
            <Image src={image} alt={imageAlt}/>
        </div>
    </div>
}

export default SwiperItemContent;
