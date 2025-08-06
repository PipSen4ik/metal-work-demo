import React from 'react';
import Image, {StaticImageData} from "next/future/image"
import listIconsItemMainCss from "./listIconsItemMainCss.module.scss"

type propTypes = {
    text: string,
    image: StaticImageData,
    imageAlt: string
}

const ListIconsItemMain: React.FC<propTypes> = ({text, image, imageAlt}) => {
    return <li className={listIconsItemMainCss.item}>
        <div>
            <Image src={image} alt={imageAlt}/>
        </div>
        <div>
            <p>{text}</p>
        </div>
    </li>
}

export default ListIconsItemMain;
