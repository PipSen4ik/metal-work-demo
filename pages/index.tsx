import type {NextPage} from 'next'
import Head from "next/head"

import MainContainer from "../src/components/pages/main/mainContainer";
import NavContentFooterLayout from "@/layouts/nav-content-footer-layout";

const HomePage: NextPage = () => {
    return <>
        <Head>
            <title>Изготовление Металлоконструкций на Заказ | Производство и Монтаж Металлоконструкций</title>
            <meta name={"description"}
                  content={"Профессиональное изготовление металлоконструкций на заказ"}/>
            <meta name="keywords" content="изготовление металлоконструкций, производство металлоконструкций, металлические конструкции, металлоконструкции на заказ, строительство из металлоконструкций, металлоконструкции для зданий, промышленные металлоконструкции, стальные конструкции"/>
        </Head>
        <NavContentFooterLayout>
        <MainContainer/>
        </NavContentFooterLayout>
    </>
}

export default HomePage
