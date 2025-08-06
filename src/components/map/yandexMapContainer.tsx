import React from 'react';
import {useMediaQuery} from "react-responsive";

import YandexMap from "@/components/map/yandexMap";

const YandexMapContainer = () => {
    const initialState = {
        center: [55.758767, 37.511270],
        zoom: 15
    }
    const is768 = useMediaQuery({query: `(min-width: 768px)`});
    const is1280 = useMediaQuery({query: `(min-width: 1280px)`});
    const is1600 = useMediaQuery({query: `(min-width: 1600px)`});

    const height = is1600 ? 813 : is1280 ? 650 : is768 ? 555 : 391

    return <YandexMap initialState={initialState} height={height}/>
}

export default YandexMapContainer;
