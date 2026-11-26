import Link from "next/link"
import { RiBarChartFill,RiTrophyLine,RiGroupLine,RiTimeLine } from "@remixicon/react"
export default function Rezult(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <div className="grid grid-cols-1 xl:grid-cols-8">
                <div className="xl:col-span-5">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">Наши результаты в цифрах</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Нам доверяют, с нами растут</h2>
                </div>
                <p className="text-md mt-2 xl:col-span-3 self-center dark:text-gray-300">
                    Цифры отражают наш опыт, подход и результат, которого достигают наши клиенты
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2">
                <div className="flex space-x-2 bg-white px-5 py-7 rounded-3xl dark:bg-transparent dark:border-2">
                    <div className="p-3 rounded-full bg-[#f5f9fe] self-start dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:border-3">
                        <RiBarChartFill size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    </div>
                    <div className="flex flex-col space-y-2">
                        <h3 className="text-3xl font-bold">50+</h3>
                        <p className="text-[#1d2939] text-md dark:text-gray-300">реализованных проектов</p>
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Сайты, сервисы, приложения и автоматизации</p>
                    </div>
                </div>

                <div className="flex space-x-2 bg-white px-5 py-7 rounded-3xl dark:bg-transparent dark:border-2">
                    <div className="p-3 rounded-full bg-[#f5f9fe] self-start dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:border-3">
                        <RiTrophyLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    </div>
                    <div className="flex flex-col space-y-2">
                        <h3 className="text-3xl font-bold">7+</h3>
                        <p className="text-[#1d2939] text-md dark:text-gray-300">лет опыта</p>
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Постоянно развиваемся и следим за технологиями</p>
                    </div>
                </div>

                <div className="flex space-x-2 bg-white px-5 py-7 rounded-3xl dark:bg-transparent dark:border-2">
                    <div className="p-3 rounded-full bg-[#f5f9fe] self-start dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:border-3">
                        <RiGroupLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    </div>
                    <div className="flex flex-col space-y-2">
                        <h3 className="text-3xl font-bold">100%</h3>
                        <p className="text-[#1d2939] text-md dark:text-gray-300">индивидуальный подход</p>
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Каждый проект уникален и проектируется под задачи бизнеса</p>
                    </div>
                </div>

                <div className="flex space-x-2 bg-white px-5 py-7 rounded-3xl dark:bg-transparent dark:border-2">
                    <div className="p-3 rounded-full bg-[#f5f9fe] self-start dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:border-3">
                        <RiTimeLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    </div>
                    <div className="flex flex-col space-y-2">
                        <h3 className="text-3xl font-bold">24/7</h3>
                        <p className="text-[#1d2939] text-md dark:text-gray-300">поддержка</p>
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Всегда на связи с нашими клиентами</p>
                    </div>
                </div>
            </div>   
            
        </section>
    )
}