import React from 'react';

import HeaderContainer from "./sections/header/headerContainer";
import SectionFirst from "@/components/pages/rolled-metal/sections/sectionFirst/section-first";
import SectionSecond from "@/components/pages/rolled-metal/sections/sectionSecond/section-second";
import SectionThird from "@/components/pages/rolled-metal/sections/sectionThird/section-third";
import SectionFour from "@/components/pages/rolled-metal/sections/sectionFour/section-four";
import {SectionSix as SectionFive} from "@/components/pages/main/sections/sectionSix/section-six"
import SectionSix from "@/components/pages/rolled-metal/sections/sectionSix/section-six"

const RolledMetal = () => {
    return <>
        <HeaderContainer/>
        <SectionFirst/>
        <SectionSecond/>
        <SectionThird/>
        <SectionFour/>
        <SectionFive/>
        <SectionSix/>
    </>
}

export default RolledMetal;
