import Link from "next/link"
import { RiArrowRightLine } from "@remixicon/react"
import DynamicViewer from "./DynamicViewer"
export default function PortfolioComponent(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <div className="grid grid-cols-1 xl:grid-cols-8 items-center">
                <div className="xl:col-span-6">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">Наши проекты</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Реальные проекты для реального бизнеса</h2>
                    <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                        Сайты, сервисы и приложения, которые решают задачи бизнеса 
                        и приносят измеряемые результаты.
                    </p>
                </div>
                <div className="justify-self-end xl:col-span-2">
                    <Link href="" className="justify-self-center font-semibold flex text-sm xl:text-lg px-5 py-3 md:px-7 md:py-4 mt-3
                    items-center gap-2 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                    hover:bg-[#0073fe] transition duration-200 transform w-fit
                    hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white dark:bg-[#2a2a2c] dark:hover:bg-[#0073fe]">Обсудить проект <RiArrowRightLine size={25}/>
                    </Link>
                </div>
            </div>
            <DynamicViewer/>
        </section>
    )
}