import type {AppProps} from 'next/app'
import Image from "next/future/image";
import Head from "next/head"
import "../src/app/reset.css"
import appCss from "./appCss.module.scss"

import WithScrollToTop from "@/hoc/scroll-to-top/scroll-to-top";

import clickToTop from "@/assets/images/general/upper.svg"

// @ts-ignore
function MyApp({Component, pageProps, handleClickToTop}: AppProps) {

    return <>
        <Head>
            <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"/>
            <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"/>
            <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"/>
            <link rel="icon" href="/favicon.ico" type="image/x-icon"/>
            <meta name="apple-mobile-web-app-title" content="MetalWork"/>
            <meta name="msapplication-TileColor" content="#da532c"/>
            <meta name="theme-color" content="#ffffff"/>
        </Head>
        <Component {...pageProps} />
        <div className={appCss.clickToTop}>
            <Image onClick={handleClickToTop} src={clickToTop} alt={"clickToTop"}/>
        </div>
    </>
}

// @ts-ignore
export default WithScrollToTop(500)(MyApp)
