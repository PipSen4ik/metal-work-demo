import React from 'react';
import Image, {StaticImageData} from "next/future/image"
import listIconsItemAddCss from "./listIconsItemAddCss.module.scss"

type propTypes = {
    text: string,
    image: StaticImageData,
    imageAlt: string
}

const ListIconsItemAdd: React.FC<propTypes> = ({text, image, imageAlt}) => {
    return <li className={listIconsItemAddCss.item}>
        <div>
            <Image src={image} alt={imageAlt}/>
        </div>
        <div>
            <p>{text}</p>
        </div>
    </li>
}

export default ListIconsItemAdd;
