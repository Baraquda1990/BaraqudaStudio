import Link from "next/link"
import Image from "next/image"
import banerServices from "@/public/banerServices.png"
import BreadcrumbServices from "./Breadcrumb"
import { RiDiamondLine,RiSettings5Line,RiShieldLine,RiBarChart2Line } from "@remixicon/react"
import Reveal from "@/components/Animate/Reveal"
export default function BanerServices(){
    return(
        <section className="flex flex-col my-5 space-y-5 md:mt-[60px] px-8">
            <div className="relative md:absolute md:right-0 md:top-0 -z-10 self-center w-[60vw] md:w-[45vw]">
                <Image src={banerServices} alt="" className="h-auto w-full" preload/>
            </div>
            <Reveal>
            <BreadcrumbServices/>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">Услуги</h1>
            <p className="lg:text-lg/8 max-w-[500px] mt-5 dark:text-gray-300">
                Разрабатываем сайты, автоматизацию, приложения
                и цифровые решения для бизнеса - от идеи до запуска
                и сопровождения.
            </p>
            </Reveal>
            <div className="grid md:grid-cols-2 2xl:grid-cols-4 items-center min-h-[100px] md:mt-10 max-w-[60vw] gap-3 xl:gap-1">
                <Reveal delay={0.1}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiDiamondLine size={45}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Комплексный подход</h3>
                        <p className="text-sm dark:text-gray-300">От идеи до результата</p>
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
                        <h3 className="font-semibold">Автоматизация бизнеса</h3>
                        <p className="text-sm dark:text-gray-300">Экономим ваше время</p>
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
                        <h3 className="font-semibold">Надежная поддержка</h3>
                        <p className="text-sm dark:text-gray-300">На всех этапах проекта</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiBarChart2Line size={45}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Решения под ваш бизнес</h3>
                        <p className="text-sm dark:text-gray-300">Гибко и масштабируемо</p>
                    </div>
                </div>
                </Reveal>
            </div>
        </section>
    )
}