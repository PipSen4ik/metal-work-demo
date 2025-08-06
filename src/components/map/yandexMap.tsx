import React from 'react';
import yandexMapCss from "./yandexMapCss.module.scss"

import {Map, Placemark, YMaps} from '@pbe/react-yandex-maps';

type propTypes = {
    initialState: {
        center: Array<number>,
        zoom: number
    },
    height: number
}

const YandexMap: React.FC<propTypes> = ({initialState, height}) => {
    return <div className={yandexMapCss.yanMap}>
        <div className={yandexMapCss.yanMapTOP}/>
        <YMaps>
            <Map width={"100%"} height={height} defaultState={initialState}>
                <Placemark geometry={[55.758767, 37.511270]}/>
            </Map>
        </YMaps>
    </div>
}

export default YandexMap;
