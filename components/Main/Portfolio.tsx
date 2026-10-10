import Link from "next/link"
import { RiArrowRightLine } from "@remixicon/react"
import PortfolioCard from "./PortfolioCard"
import i1 from "@/public/01.jpg"
import i2 from "@/public/02.jpg"
import i3 from "@/public/03.jpg"
export default function Portfolio(){
    return (
        <section className="flex flex-col my-5 mt-[50px]">
            <p className="uppercase tracking-wider text-[#1171f1] font-semibold">Портфолио</p>
            <div className="grid grid-cols-6 items-center">
                <div className="col-span-4">
                    <h2 className="text-3xl font-bold">Реальные проекты для реального бизнеса</h2>
                </div>
                <div className="justify-self-end col-span-2">
                    <Link href="" className="justify-self-center text-lg font-semibold flex 
                    items-center gap-2 px-7 py-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                    hover:bg-[#0073fe] transition duration-200 transform w-fit
                    hover:border-[#0073fe] hover:text-white">Смотреть все проекты <RiArrowRightLine size={25}/>
                    </Link>
                </div>
            </div>
            <div className="grid grid-cols-3 my-5">
                <PortfolioCard imgSrc={i1.src} href="https://altairkids.shop/" cardTitle="Сайт детской одежды" cardDesc="Сайт каталог"/>
                <PortfolioCard imgSrc={i2.src} href="http://85.29.147.68/" cardTitle="Сайт аренды декора" cardDesc="Интернет магазин"/>
                <PortfolioCard imgSrc={i3.src} href="https://baraquda1990.github.io/finOnePage/" cardTitle="Сайт кредитного брокера" cardDesc="Лендинг"/>
            </div>
        </section>
    )
}