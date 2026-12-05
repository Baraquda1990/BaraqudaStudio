import Link from "next/link"
import { RiArticleLine,RiBriefcase4Line,RiShoppingCartLine,RiRecycleLine,RiPuzzleLine,RiDatabase2Line,RiTelegram2Line,RiRobot2Line,RiAndroidLine } from "@remixicon/react"
import Reveal from "../Animate/Reveal"
import Typewriter from "../Animate/Typewriter"
export default function Prices(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <Reveal>
            <div>
                <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                    <Typewriter text="Цены"/>
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Прозрачные цены на разработку</h2>
                <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                    Гибкие условия и фиксированные цены на популярные услуги.
                </p>
            </div>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
                <Reveal delay={0.1}>
                <div className="bg-white px-5 py-7 rounded-3xl h-[180px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-2 ">
                        <div><RiArticleLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <div className="flex flex-col">
                            <h3 className="text-[16px] font-semibold">Лендинг</h3>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-1">Одностраничный сайт для ваших целей</p>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-2">от <b>30 000 ₸</b></p>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.1}>
                <div className="bg-white px-5 py-7 rounded-3xl h-[180px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-2 ">
                        <div><RiBriefcase4Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <div className="flex flex-col">
                            <h3 className="text-[16px] font-semibold">Корпоративный сайт</h3>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-1">Представительство вашей компании</p>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-2">от <b>70 000 ₸</b></p>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.1}>
                <div className="bg-white px-5 py-7 rounded-3xl h-[180px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-2 ">
                        <div><RiShoppingCartLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <div className="flex flex-col">
                            <h3 className="text-[16px] font-semibold">Интернет магазин</h3>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-1">Продажи онлайн с удобным каталогом</p>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-2">от <b>90 000 ₸</b></p>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.1}>
                <div className="bg-white px-5 py-7 rounded-3xl h-[180px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-2 ">
                        <div><RiRecycleLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <div className="flex flex-col">
                            <h3 className="text-[16px] font-semibold">Редизайн</h3>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-1">Обновим ваш сайт с учетом современных трендов</p>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-2">от <b>40 000 ₸</b></p>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="bg-white px-5 py-7 rounded-3xl h-[180px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-2 ">
                        <div><RiPuzzleLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <div className="flex flex-col">
                            <h3 className="text-[16px] font-semibold">Интеграции</h3>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-1">Подключение сервисов и API</p>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-2">от <b>35 000 ₸</b></p>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="bg-white px-5 py-7 rounded-3xl h-[180px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-2 ">
                        <div><RiDatabase2Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <div className="flex flex-col">
                            <h3 className="text-[16px] font-semibold">Парсинг</h3>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-1">Сбор и обработка данных</p>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-2">от <b>25 000 ₸</b></p>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="bg-white px-5 py-7 rounded-3xl h-[180px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-2 ">
                        <div><RiTelegram2Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <div className="flex flex-col">
                            <h3 className="text-[16px] font-semibold">Телеграм боты</h3>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-1">Автоматизация в Telegram</p>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-2">от <b>30 000 ₸</b></p>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="bg-white px-5 py-7 rounded-3xl h-[180px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-2 ">
                        <div><RiRobot2Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <div className="flex flex-col">
                            <h3 className="text-[16px] font-semibold">Боты автоматизации</h3>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-1">Боты для бизнес-задач и рутины</p>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-2">от <b>45 000 ₸</b></p>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="bg-white px-5 py-7 rounded-3xl h-[180px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-2 ">
                        <div><RiAndroidLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <div className="flex flex-col">
                            <h3 className="text-[16px] font-semibold">Разработка на Android и iOS</h3>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-1">Мобильные приложения для Android и iOS</p>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-2">от <b>120 000 ₸</b></p>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="bg-white px-5 py-7 rounded-3xl h-[180px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-2 ">
                        <div><RiAndroidLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <div className="flex flex-col">
                            <h3 className="text-[16px] font-semibold">Разработка под Windows и Linux</h3>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-1">Приложения и сервисы для десктопа</p>
                            <p className="text-[#3b4d65] text-sm dark:text-gray-300 mt-2">от <b>60 000 ₸</b></p>
                        </div>
                    </div>
                </div>
                </Reveal>
            </div>


        </section>
    )
}