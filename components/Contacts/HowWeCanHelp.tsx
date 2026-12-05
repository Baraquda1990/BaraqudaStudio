import { RiDiamondLine,RiComputerLine,RiShoppingCart2Line,RiWebhookLine,RiTelegram2Line,RiSmartphoneLine,RiGroupLine,RiLightbulbLine } from "@remixicon/react"
import Reveal from "../Animate/Reveal"
export default function HowWeCanHelp(){
    return(
        <section className="flex flex-col my-5 space-y-2 bg-white rounded-3xl h-full dark:bg-transparent dark:border-2">
            <div className="px-5 sm:px-10 pt-5">
            <Reveal>
            <h2 className="text-xl font-bold mt-2">Как мы можем помочь</h2>
            <p className="text-sm/5 dark:text-gray-300">
                Мы разрабатываем цифровые решения, которые помогают бузнесу расти. 
                Обсудим вашу задачу и предложим оптимальный подход.
            </p>
            </Reveal>
            <div className="flex flex-col space-y-2 mt-2">
                <Reveal delay={0.1}>
                <div className="flex flex-col sm:flex-row items-center sm:space-x-4">
                    <div className="text-[#0054fb] dark:text-[#4dc1ff]"><RiDiamondLine size={40}/></div>
                    <div className="text-center sm:text-left">
                        <h3 className="font-semibold">Корпоративные сайты</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Надежные сайты для компаний любого масштаба</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex flex-col sm:flex-row items-center sm:space-x-4">
                    <div className="text-[#0054fb] dark:text-[#4dc1ff]"><RiComputerLine size={40}/></div>
                    <div className="text-center sm:text-left">
                        <h3 className="font-semibold">Лендинги</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Продающие страницы для запуска продуктов и услуг</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex flex-col sm:flex-row items-center sm:space-x-4">
                    <div className="text-[#0054fb] dark:text-[#4dc1ff]"><RiShoppingCart2Line size={40}/></div>
                    <div className="text-center sm:text-left">
                        <h3 className="font-semibold">Интернет-магазины</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Сайты с оплатой и удобным управлением</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="flex flex-col sm:flex-row items-center sm:space-x-4">
                    <div className="text-[#0054fb] dark:text-[#4dc1ff]"><RiWebhookLine size={40}/></div>
                    <div className="text-center sm:text-left">
                        <h3 className="font-semibold">Автоматизация и интеграции</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">CRM, платежные системы, внешние сервисы и API</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.5}>
                <div className="flex flex-col sm:flex-row items-center sm:space-x-4">
                    <div className="text-[#0054fb] dark:text-[#4dc1ff]"><RiTelegram2Line size={40}/></div>
                    <div className="text-center sm:text-left">
                        <h3 className="font-semibold">Telegram-боты</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Боты для продаж, поддержки и автоматизации</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.6}>
                <div className="flex flex-col sm:flex-row items-center sm:space-x-4">
                    <div className="text-[#0054fb] dark:text-[#4dc1ff]"><RiSmartphoneLine size={40}/></div>
                    <div className="text-center sm:text-left">
                        <h3 className="font-semibold">Мобильные приложения</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Для iOS и Android</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.7}>
                <div className="flex flex-col sm:flex-row items-center sm:space-x-4">
                    <div className="text-[#0054fb] dark:text-[#4dc1ff]"><RiGroupLine size={40}/></div>
                    <div className="text-center sm:text-left">
                        <h3 className="font-semibold">Поддержка и развитие</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Техническая поддержка, обновления и новые возможности</p>
                    </div>
                </div>
                </Reveal>
            </div>
            </div>
            <Reveal delay={0.8}>
            <div className="flex flex-col sm:flex-row items-center sm:space-x-4 bg-[#ebf6fe] mx-5 my-1 rounded-2xl px-4 py-3 dark:bg-[#2a2a2c]">
                <div className="text-[#0054fb] dark:text-[#4dc1ff]"><RiLightbulbLine size={50}/></div>
                <div className="text-center sm:text-left">
                    <h3 className="font-bold text-[#0054fb] dark:text-white">Обсудим бюджет и сроки</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-200">Подберем оптимальное решение под ваши задачи, сроки и бюджет.
                    </p>
                </div>
            </div>
            </Reveal>
            
        </section>  
    )
}