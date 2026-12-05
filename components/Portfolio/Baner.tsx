import Link from "next/link"
import Image from "next/image"
import banerPortfolio from "@/public/banerPortfolio.png"
import BreadcrumbPortfolio from "./Breadcrumb"
import { RiVipDiamondLine,RiTrophyLine,RiGroupLine,RiBarChart2Line } from "@remixicon/react"
import Reveal from "@/components/Animate/Reveal"
import AnimatedCounter from "../Animate/AnimatedCounter"
export default function BanerPortfolio(){
    return(
        <section className="flex flex-col my-5 space-y-5 mt-[60px] px-8">
            <div className="relative md:absolute md:right-0 md:top-0 -z-10 self-center w-[60vw] md:w-[45vw]">
                <Image src={banerPortfolio} alt="" className="h-auto w-full" preload/>
            </div>
            <Reveal>
            <BreadcrumbPortfolio/>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">Портфолио</h1>
            <p className="lg:text-lg/8 max-w-[500px] mt-5 dark:text-gray-300">
                Реализованные цифровые проекты, которые помогают 
                бизнесу расти, привлекать клиентов и автоматизировать
                процессы.
            </p>
            </Reveal>
            <div className="grid md:grid-cols-2 2xl:grid-cols-4 items-center min-h-[100px] md:mt-10 max-w-[60vw] gap-3 xl:gap-1">
                <Reveal delay={0.1}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiBarChart2Line size={45}/>
                    </div>
                    <div>
                        <p><span className="font-bold block"><AnimatedCounter value={50} suffix="+" duration={1.5}/></span>реализованных проектов</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiTrophyLine size={45}/>
                    </div>
                    <div>
                        <p>Разные отрасли бизнеса</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiVipDiamondLine size={45}/>
                    </div>
                    <div>
                        <p>Измеряемые результаты для клиентов</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiGroupLine size={45}/>
                    </div>
                    <div>
                        <p>Долгосрочное сотрудничество и поддержка</p>
                    </div>
                </div>
                </Reveal>
            </div>
        </section>
    )
}