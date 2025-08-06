import React from 'react';

import HeaderContainer from "./sections/header/headerContainer";
import SectionFirstContainer from "@/components/pages/main/sections/sectionFirst/section-firstContainer";
import SectionSecondContainer from "@/components/pages/main/sections/sectionSecond/section-secondContainer";
import SectionThird from "@/components/pages/main/sections/sectionThird/section-third";
import SectionFour from "@/components/pages/main/sections/sectionFour/section-four";
import SectionFive from "@/components/pages/main/sections/sectionFive/section-five";
import {SectionSix} from "@/components/pages/main/sections/sectionSix/section-six";
import SectionSeven from "@/components/pages/main/sections/sectionSeven/section-seven";
import SectionEightContainer from "@/components/pages/main/sections/sectionEight/section-eightContainer";

const Main = () => {
    return <>
        <HeaderContainer/>
        <SectionFirstContainer/>
        <SectionSecondContainer/>
        <SectionThird/>
        <SectionFour/>
        <SectionFive/>
        <SectionSix/>
        <SectionSeven/>
        <SectionEightContainer/>
    </>
}

export default Main;
