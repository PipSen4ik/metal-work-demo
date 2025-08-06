import type {NextPage} from 'next'
import Head from "next/head"

import NavContentFooterLayout from "@/layouts/nav-content-footer-layout";
import EquipmentContainer from "@/components/pages/equipment/equipmentContainer";

const EquipmentPage: NextPage = () => {
    return <>
        <Head>
            <title>Современные станки и промышленное оборудование: надежность и качество для вашего бизнеса | MetalWork</title>
            <meta name={"description"}
                  content={"Широкий выбор станков и промышленного оборудования для различных отраслей"}/>
        </Head>
        <NavContentFooterLayout>
            <EquipmentContainer/>
        </NavContentFooterLayout>
    </>
}

export default EquipmentPage
