import Link from "next/link"
import { RiArrowRightLine,RiComputerLine,RiSpaceShipLine,RiShoppingBasketLine,RiGroupLine,RiSmartphoneLine,RiRecycleLine,RiEqualizerLine,RiPuzzleLine,RiFileList2Line,RiSettings5Line,RiTelegram2Line,RiDatabase2Line } from "@remixicon/react"
import Typewriter from "../Animate/Typewriter"
import Reveal from "../Animate/Reveal"
import { Button } from "../ui/button"
import SubmitRequest from "@/components/Modal/SubmitRequest"
export default function ServicesServices(){
    const btnTrgrConsultation=(
        <Button className="justify-self-center text-lg font-semibold flex text-sm xl:text-lg px-7 py-7 mt-3
        items-center gap-2 rounded-full text-[#0073fe] border-2 border-[#9ec8fc] bg-transparent cursor-pointer
        hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
        hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white 
        dark:bg-[#2a2a2c] dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]">Получить консультацию <RiArrowRightLine size={25}/>
        </Button>
    )
    const btnTrgr=(
        <Button className="text-lg font-semibold flex bg-transparent cursor-pointer
            items-center gap-2 px-3 py-6 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
            hover:bg-[#0073fe] active:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]"
            ><RiArrowRightLine className="!w-6 !h-6 shrink-0"/>
        </Button>
    )
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <Reveal>
            <div className="grid grid-cols-1 xl:grid-cols-6 items-center">
                <div className="xl:col-span-4">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                        <Typewriter text="Наши услуги"/>
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Полный спектр услуг для вашего бизнеса</h2>
                    <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                        От создания сайтов до сложных автоматизаций и приложений. Берем на себя все этапы 
                        от идеи и проектирования до запуска и сопровождения.
                    </p>
                </div>
                <div className="justify-self-end xl:col-span-2">
                    <SubmitRequest buttonTrigger={btnTrgrConsultation} projectDescription="Здравствуйте, я хочу обсудить проект ... "/>
                </div>
            </div>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                <Reveal delay={0.1}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiComputerLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Разработка корпоративных сайтов</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Надежные сайты для компаний любого масштаба</p>
                        
                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Корпоративные сайты" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке корпоративного сайта."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.1}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiSpaceShipLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Лендинги</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Продающие страницы для запуска продуктов и услуг</p>
                        
                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Лендинг" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке лендинга."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.1}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiShoppingBasketLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Интернет- магазины</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Сайты с оплатой, доставкой и удобным управлением</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Интернет магазин" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке интернет магазина."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.1}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiRecycleLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Редизайн сайтов</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Обновим дизайн и структуру, повысим конверсию</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Редизайн сайтов" projectDescription="Здравствуйте! Я хочу рассмотреть услугу обновления сайта."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiPuzzleLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Интеграции</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">CRM, платежные системы, сервисы и API</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Интеграции" projectDescription="Здравствуйте! Я хочу рассмотреть услугу интеграции."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiSettings5Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Поддержка</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Техническая поддержка, обновления и развитие сайта</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Поддержка сайта" projectDescription="Здравствуйте! Я хочу рассмотреть услугу поддержки сайта."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiDatabase2Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Парсинг</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Сбор и структурирование данных с любых источников</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Парсинг" projectDescription="Здравствуйте! Я хочу рассмотреть услугу парсинга."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiTelegram2Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Телеграм-боты</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Боты для продаж, поддержки и автоматизации</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Телеграм бот" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке телеграм бота."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiSettings5Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Боты автоматизации браузера</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Автоматизация действий в браузере</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Бот автоматизации браузера" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке бота автоматизации браузера."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiFileList2Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Боты автоматизации рутинных задач</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Сокращаем рутину, экономим ваше время</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Бот автоматизации рутинных задач" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке бота автоматизации рутинных задач."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiGroupLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">CRM-системы</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Внедрение и настройка CRM для эффективных продаж</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="CRM-системы" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке CRM-системы."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiEqualizerLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Администрирование</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Настройка серверов, доменов, почты и инфраструктуры</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Администрирование" projectDescription="Здравствуйте! Я хочу рассмотреть услугу администрирования."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiSmartphoneLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Разработка приложений <br/> для Android и iOS</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Современные мобильные приложения для вашего бизнеса</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Мобильная разработка" projectDescription="Здравствуйте! Я хочу узнать подробнее о мобильной разработке."/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiComputerLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Разработка <br/> под Windows и Linux</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Десктопные приложения и системные решения любой сложности</p>

                        <SubmitRequest buttonTrigger={btnTrgr} projectType="Десктопные приложения" projectDescription="Здравствуйте! Я хочу узнать подробнее о десктопных приложений."/>
                    </div>
                </div>
                </Reveal>
            </div>

        </section>
    )
}