import React, {ReactNode} from 'react';

import globalCss from "@/app/global.module.css";

type propTypes = {
    children: Array<ReactNode> | ReactNode
}

const BordersMainLayout: React.FC<propTypes> = ({children}) => {
    return <div className={globalCss.container}>
        <div className={globalCss.content}>
            {children}
        </div>
    </div>
}

export default BordersMainLayout;
