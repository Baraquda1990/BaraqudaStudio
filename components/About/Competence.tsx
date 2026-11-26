import Link from "next/link"
import { RiArrowRightLine,RiComputerLine,RiShoppingCart2Line,RiDatabase2Line,RiSmartphoneLine,RiTelegram2Line,
    RiLinksLine,RiSettings5Line } from "@remixicon/react"
export default function Competence(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <div className="grid grid-cols-1 xl:grid-cols-7 items-center">
                <div className="xl:col-span-5">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">Технологии и компетенции</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Используем лучшие инструменты для ваших задач</h2>
                </div>
                <div className="xl:col-span-2 justify-self-end">
                    <Link href="" className="justify-self-center font-semibold flex text-sm xl:text-lg px-5 py-3 md:px-7 md:py-4 mt-3
                    items-center gap-2 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                    hover:bg-[#0073fe] transition duration-200 transform w-fit
                    hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white dark:bg-[#2a2a2c] dark:hover:bg-[#0073fe]">Все технологии <RiArrowRightLine size={25}/>
                    </Link>
                </div>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-2">
                <div className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2">
                    <RiComputerLine size={40} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-sm mt-1 min-h-[50px]">Сайты и корпоративные решения</h3>
                </div>

                <div className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2">
                    <RiShoppingCart2Line size={40} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-sm mt-1 min-h-[50px]">Интернет магазины</h3>
                </div>

                <div className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2">
                    <RiDatabase2Line size={40} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-sm mt-1 min-h-[50px]">CRM-системы</h3>
                </div>
                
                <div className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2">
                    <RiSmartphoneLine size={40} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-sm mt-1 min-h-[50px]">Мобильные приложения</h3>
                </div>

                <div className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2">
                    <RiTelegram2Line size={40} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-sm mt-1 min-h-[50px]">Telegram-боты</h3>
                </div>

                <div className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2">
                    <RiLinksLine size={40} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-sm mt-1 min-h-[50px]">Интеграции и API</h3>
                </div>

                <div className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2">
                    <RiDatabase2Line size={40} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-sm mt-1 min-h-[50px]">Парсинг данных</h3>
                </div>

                <div className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2">
                    <RiSettings5Line size={40} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-sm mt-1 min-h-[50px]">Решения под Windows и Linux</h3>
                </div>
            </div>

        </section>
    )
}