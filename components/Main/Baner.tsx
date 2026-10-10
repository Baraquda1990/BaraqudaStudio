import Image from "next/image"
import baner from "@/public/baner.jpg"
import Link from "next/link"
import { RiArrowRightLine,RiArrowRightSFill,RiBarChartGroupedLine } from "@remixicon/react"
export default function Baner(){
    return(
        <section className="flex flex-col my-5 space-y-4 max-w-[600px] mt-[50px]">
            <div className="absolute right-0 top-0 -z-10 w-[55vw]">
                <Image src={baner} alt="" className="h-auto w-full"/>
            </div>
            <p className="uppercase tracking-wider text-[#1171f1] font-semibold">Сайты, которые развивают бизнес</p>
            <h1 className="text-6xl font-bold">Создание сайтов для бизнеса</h1>
            <p className="text-lg/8 max-w-[500px] mt-5">
                Разрабатываем современные сайты для команий:
                от лендингов до сложных web-проектов. Продуманный 
                дизайн, удобная структура и технологии, которые работают на ваш рост.
            </p>
            <div className="flex items-center space-x-10 min-h-[100px]">

                <Link href="" className="justify-self-center text-lg font-semibold flex 
                items-center gap-2 px-7 py-4 bg-[#0073fe] rounded-4xl text-white
                hover:bg-[#02a8fe] transition duration-200 transform">Обсудить проект <RiArrowRightLine size={25}/>
                </Link>

                <Link href="" className="flex items-center space-x-4 font-medium
                px-2 py-1 hover:border-2 hover:border-[#02a8fe] rounded-full
                hover:[&>div]:bg-[#02a8fe] hover:[&>div]:text-white">
                    <div className="p-4 border-2 rounded-full border-[#cde1fd] text-[#045afa]
                    transition duration-200 transform"><RiArrowRightSFill size={30}/></div>
                    <p className="text-[#2c4065]">Смотреть работы</p>
                </Link>
            </div>
        </section>
    )
}