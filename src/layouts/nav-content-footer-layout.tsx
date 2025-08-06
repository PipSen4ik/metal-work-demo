import React, {ReactNode} from 'react';

import NavContainer from "@/components/nav/nav-container";
import FooterContainer from "@/components/footer/footerContainer";

type propTypes = {
    children: Array<ReactNode> | ReactNode
}

const NavContentFooterLayout: React.FC<propTypes> = ({children}) => {
    return <>
        <NavContainer/>
        {children}
        <FooterContainer/>
    </>
}

export default NavContentFooterLayout;
