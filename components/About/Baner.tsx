import Image from "next/image"
import banerAbout from "@/public/banerAbout.png"
import BreadcrumbAbout from "./Breadcrumb"
import {RiShieldLine,RiVipDiamondLine,RiSettings5Line} from "@remixicon/react"
import Reveal from "../Animate/Reveal"
export default function BanerAbout(){
    return(
        <section className="flex flex-col my-5 space-y-5 mt-[60px] px-8">
            <div className="relative md:absolute md:right-0 md:top-0 -z-10 self-center w-[60vw] md:w-[45vw]">
                <Image src={banerAbout} alt="" className="h-auto w-full" preload/>
            </div>
            <Reveal>
            <BreadcrumbAbout/>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">О нас</h1>
            <p className="lg:text-lg/8 max-w-[500px] mt-5 dark:text-gray-300">
                Мы помогаем бизнесу запускать современные сайты, автоматизации и цифровые продукты, 
                которые решают реальные задачи и приносят измеримый результат.
            </p>
            </Reveal>
            <div className="grid md:grid-cols-2 2xl:grid-cols-4 items-center min-h-[100px] md:mt-10 max-w-[60vw] gap-3 xl:gap-1">
                <Reveal delay={0.1}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiVipDiamondLine size={45}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Бизнес-ориентированный подход</h3>
                        <p className="text-sm dark:text-gray-300">Думаем о вашем результате</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiSettings5Line size={45}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Полный цикл разработки</h3>
                        <p className="text-sm dark:text-gray-300">От идеи до сопровождения</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiShieldLine size={45}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Надежное партнерство</h3>
                        <p className="text-sm dark:text-gray-300">Строим долгосрочные отношения</p>
                    </div>
                </div>
                </Reveal>
            </div>
        </section>
    )
}