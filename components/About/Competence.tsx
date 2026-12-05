import Link from "next/link"
import { RiArrowRightLine,RiComputerLine,RiShoppingCart2Line,RiDatabase2Line,RiSmartphoneLine,RiTelegram2Line,
    RiLinksLine,RiSettings5Line } from "@remixicon/react"
import Typewriter from "../Animate/Typewriter"
import SubmitRequest from "@/components/Modal/SubmitRequest"
import { Button } from "../ui/button"
export default function Competence(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <div>
                <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                    <Typewriter text="Технологии и компетенции"/>
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Используем лучшие инструменты для ваших задач</h2>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-2 mt-6">
                <SubmitRequest buttonTrigger={
                    <Button className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2 dark:border-gray-600
                    min-h-[200px] hover:bg-white cursor-pointer hover:scale-105 text-black dark:text-white justify-start items-start">
                    <RiComputerLine className="text-[#0073fe] dark:text-[#4dc1ff] !w-10 !h-10"/>
                    <span className="text-md font-normal mt-1 min-h-[50px] whitespace-normal break-words text-left">Сайты и корпоративные решения</span>
                    </Button>
                } projectType="Корпоративные сайты" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке корпоративного сайта."/>
                
                <SubmitRequest buttonTrigger={
                    <Button className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2 dark:border-gray-600
                    min-h-[200px] hover:bg-white cursor-pointer hover:scale-105 text-black dark:text-white justify-start items-start">
                    <RiShoppingCart2Line className="text-[#0073fe] dark:text-[#4dc1ff] !w-10 !h-10"/>
                    <span className="text-md font-normal mt-1 min-h-[50px] whitespace-normal break-words text-left">Интернет магазины</span>
                    </Button>
                } projectType="Интернет магазин" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке интернет магазина."/>

                <SubmitRequest buttonTrigger={
                    <Button className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2 dark:border-gray-600
                    min-h-[200px] hover:bg-white cursor-pointer hover:scale-105 text-black dark:text-white justify-start items-start">
                    <RiDatabase2Line className="text-[#0073fe] dark:text-[#4dc1ff] !w-10 !h-10"/>
                    <span className="text-md font-normal mt-1 min-h-[50px] whitespace-normal break-words text-left">CRM-системы</span>
                    </Button>
                } projectType="CRM-системы" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке CRM-системы."/>

                <SubmitRequest buttonTrigger={
                    <Button className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2 dark:border-gray-600
                    min-h-[200px] hover:bg-white cursor-pointer hover:scale-105 text-black dark:text-white justify-start items-start">
                    <RiSmartphoneLine className="text-[#0073fe] dark:text-[#4dc1ff] !w-10 !h-10"/>
                    <span className="text-md font-normal mt-1 min-h-[50px] whitespace-normal break-words text-left">Мобильные приложения</span>
                    </Button>
                } projectType="Мобильная разработка" projectDescription="Здравствуйте! Я хочу узнать подробнее о мобильной разработке."/>
                
                <SubmitRequest buttonTrigger={
                    <Button className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2 dark:border-gray-600
                    min-h-[200px] hover:bg-white cursor-pointer hover:scale-105 text-black dark:text-white justify-start items-start">
                    <RiTelegram2Line className="text-[#0073fe] dark:text-[#4dc1ff] !w-10 !h-10"/>
                    <span className="text-md font-normal mt-1 min-h-[50px] whitespace-normal break-words text-left">Telegram-боты</span>
                    </Button>
                } projectType="Телеграм бот" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке телеграм бота."/>
                
                <SubmitRequest buttonTrigger={
                    <Button className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2 dark:border-gray-600
                    min-h-[200px] hover:bg-white cursor-pointer hover:scale-105 text-black dark:text-white justify-start items-start">
                    <RiLinksLine className="text-[#0073fe] dark:text-[#4dc1ff] !w-10 !h-10"/>
                    <span className="text-md font-normal mt-1 min-h-[50px] whitespace-normal break-words text-left">Интеграции и API</span>
                    </Button>
                } projectType="Интеграции" projectDescription="Здравствуйте! Я хочу рассмотреть услугу интеграции."/>
                
                <SubmitRequest buttonTrigger={
                    <Button className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2 dark:border-gray-600
                    min-h-[200px] hover:bg-white cursor-pointer hover:scale-105 text-black dark:text-white justify-start items-start">
                    <RiDatabase2Line className="text-[#0073fe] dark:text-[#4dc1ff] !w-10 !h-10"/>
                    <span className="text-md font-normal mt-1 min-h-[50px] whitespace-normal break-words text-left">Парсинг данных</span>
                    </Button>
                } projectType="Парсинг" projectDescription="Здравствуйте! Я хочу рассмотреть услугу парсинга."/>
            
                <SubmitRequest buttonTrigger={
                    <Button className="flex flex-col space-y-2 bg-white px-5 py-5 rounded-3xl relative dark:bg-transparent dark:border-2 dark:border-gray-600
                    min-h-[200px] hover:bg-white cursor-pointer hover:scale-105 text-black dark:text-white justify-start items-start">
                    <RiSettings5Line className="text-[#0073fe] dark:text-[#4dc1ff] !w-10 !h-10"/>
                    <span className="text-md font-normal mt-1 min-h-[50px] whitespace-normal break-words text-left">Решения под Windows и Linux</span>
                    </Button>
                } projectType="Десктопные приложения" projectDescription="Здравствуйте! Я хочу узнать подробнее о десктопных приложений."/>
            </div>

        </section>
    )
}