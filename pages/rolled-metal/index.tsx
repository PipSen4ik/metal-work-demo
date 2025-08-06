import type {NextPage} from 'next'
import Head from "next/head"

import NavContentFooterLayout from "@/layouts/nav-content-footer-layout";
import RolledMetal from "@/components/pages/rolled-metal/rolled-metal";

const RolledMetalPage: NextPage = () => {
    return <>
        <Head>
            <title>Металлопрокат в Москве и области - оптом и в розницу с доставкой | MetalWork</title>
            <meta name={"description"}
                  content={"Купить металлопрокат в Москве и МО. Оптом и в розницу. Высокое качество и доступные цены"}/>
        </Head>
        <NavContentFooterLayout>
            <RolledMetal/>
        </NavContentFooterLayout>
    </>
}

export default RolledMetalPage
