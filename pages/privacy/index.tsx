import type {NextPage} from 'next'
import Head from "next/head"

import NavContentFooterLayout from "@/layouts/nav-content-footer-layout";
import Privacy from "@/components/pages/privacy/privacy";

const PrivacyPage: NextPage = () => {
    return <>
        <Head>
            <title>Политика в отношении обработки персональных данных | MetalWork</title>
            <meta name={"description"}
                  content={"Обработка персональных данных"}/>
        </Head>
        <NavContentFooterLayout>
            <Privacy/>
        </NavContentFooterLayout>
    </>
}

export default PrivacyPage
