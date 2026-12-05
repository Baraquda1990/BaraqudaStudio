import Link from "next/link"
import PortfolioCard from "./PortfolioCard"
import i1 from "@/public/01.jpg"
import i2 from "@/public/02.jpg"
import i3 from "@/public/03.jpg"
import Reveal from "../Animate/Reveal"
import Typewriter from "../Animate/Typewriter"
import ProjectsModal from "./ProjectsModal"
export default function Portfolio(){
    return (
        <section className="flex flex-col my-5 mt-[50px] mx-3">
            <Reveal>

            <div className="grid grid-cols-1 xl:grid-cols-6 items-center">
                <div className="xl:col-span-4">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                        <Typewriter text="Портфолио"/>
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold mt-2">Реальные проекты для реального бизнеса</h2>
                </div>
                <div className="justify-self-end xl:col-span-2">
                    <ProjectsModal/>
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