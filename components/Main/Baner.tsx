import Image from "next/image"
import baner from "@/public/baner.png"
import Link from "next/link"
import { RiArrowRightLine,RiArrowRightSFill,RiBarChartGroupedLine } from "@remixicon/react"
import Reveal from "../Animate/Reveal"
import Typewriter from "../Animate/Typewriter"
import { Button } from "../ui/button"
import SubmitRequest from "@/components/Modal/SubmitRequest"
export default function Baner(){
    const bntTrgr=(<Button className="justify-self-center text-md font-semibold flex cursor-pointer
                                    items-center gap-2 mt-4 md:mt-0 px-7 py-7 bg-[#0073fe] rounded-4xl text-white
                                    hover:bg-[#02a8fe] active:bg-[#02a8fe] transition duration-200 transform"
                    >Обсудить проект <RiArrowRightLine size={25}/></Button>)
    return(
        <section className="flex flex-col my-5 space-y-4 w-full max-w-full md:max-w-[600px] md:mt-[50px] px-8">
            <div className="relative md:absolute md:right-0 md:top-0 -z-10 md:w-[55vw]">
                <Image src={baner} alt="" className="h-auto w-full" preload/>
            </div>
            <Reveal>
            <p className="text-sm lg:text-lg uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff]">
                <Typewriter text="Сайты, которые развивают бизнес"/>
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-15">Сайт под ключ</h1>
            <p className="lg:text-lg/8 md:max-w-[500px] mt-5 dark:text-gray-300">
                Разрабатываем современные сайты для команий:
                от лендингов до сложных web-проектов. Продуманный 
                дизайн, удобная структура и технологии, которые работают на ваш рост.
            </p>
            <div className="flex flex-col md:flex-row items-center md:space-x-10 min-h-[100px] space-y-2">

                <SubmitRequest buttonTrigger={bntTrgr} projectDescription="Здравствуйте, я хочу обсудить проект ..."/>

                <Link href="/portfolio" className="justify-self-center flex items-center space-x-4 font-medium
                px-2 py-1 hover:border-2 hover:border-[#02a8fe] rounded-full
                hover:[&>div]:bg-[#02a8fe] active:[&>div]:bg-[#02a8fe] hover:[&>div]:text-white">
                    <div className="p-3 md:p-4 border-2 rounded-full border-[#cde1fd] text-[#045afa] dark:text-[#fff]
                    transition duration-200 transform"><RiArrowRightSFill size={30}/></div>
                    <p className="text-[#2c4065] dark:text-[#fff]">Смотреть работы</p>
                </Link>
            </div>
            </Reveal>
        </section>
    )
}