import React from 'react';

import HeaderContainer from "./sections/header/headerContainer";
import SectionFirst from "@/components/pages/equipment/sections/sectionFirst/section-first";
import SectionSecond from "@/components/pages/equipment/sections/sectionSecond/section-second";
import SectionThirdContainer from "@/components/pages/equipment/sections/sectionThird/section-thirdContainer";
import SectionFour from "@/components/pages/equipment/sections/sectionFour/section-four";
import {SectionSix as SectionFive} from "@/components/pages/main/sections/sectionSix/section-six"


const Equipment = () => {
    return <>
        <HeaderContainer/>
        <SectionFirst/>
        <SectionSecond/>
        <SectionThirdContainer/>
        <SectionFour/>
        <SectionFive/>
    </>
}

export default Equipment;
