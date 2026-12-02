import Link from "next/link"
import { RiArrowRightLine } from "@remixicon/react"
import PortfolioCard from "./PortfolioCard"
import i1 from "@/public/01.jpg"
import i2 from "@/public/02.jpg"
import i3 from "@/public/03.jpg"
import Reveal from "../Reveal"
import Typewriter from "../Typewriter"
import ProjectsModal from "./ProjectsModal"
export default function Portfolio(){
    return (
        <section className="flex flex-col my-5 mt-[50px] mx-3">
            <Reveal>
            <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                <Typewriter text="Портфолио"/>
            </p>
            <div className="grid grid-cols-1 xl:grid-cols-6 items-center">
                <div className="xl:col-span-4">
                    <h2 className="text-2xl sm:text-3xl font-bold">Реальные проекты для реального бизнеса</h2>
                </div>
                <div className="justify-self-end xl:col-span-2">
                    <Link href="/portfolio" className="justify-self-center text-lg font-semibold flex text-sm xl:text-lg px-5 py-3 md:px-7 md:py-4 mt-3
                    items-center gap-2 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                    hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
                    hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white dark:bg-[#2a2a2c] dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]">Смотреть все проекты <RiArrowRightLine size={25}/>
                    </Link>
                </div>
            </div>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-5 space-x-5 space-y-3">
                <Reveal delay={0.1}>
                    <PortfolioCard imgSrc={i1.src} href="https://altairkids.shop/" cardTitle="Сайт детской одежды" cardDesc="Сайт каталог"/>
                </Reveal>
                <Reveal delay={0.2}>
                    <PortfolioCard imgSrc={i2.src} href="http://85.29.147.68/" cardTitle="Сайт аренды декора" cardDesc="Интернет магазин"/>
                </Reveal>
                <Reveal delay={0.3}>
                    <PortfolioCard imgSrc={i3.src} href="https://baraquda1990.github.io/finOnePage/" cardTitle="Сайт кредитного брокера" cardDesc="Лендинг"/>
                </Reveal>
            </div>
        </section>
    )
}