import React from 'react';
import Header from './header';
import {useMediaQuery} from "react-responsive";


const HeaderContainer = () => {
    const is420 = useMediaQuery({query: `(min-width: 420px)`});

    return <Header hyphen={is420}/>
}

export default HeaderContainer;
