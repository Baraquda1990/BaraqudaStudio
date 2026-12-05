import Link from "next/link"
import { RiArrowRightLine,RiComputerLine,RiSpaceShipLine,RiShoppingBasketLine,RiRecycleLine,RiPuzzleLine,RiSettings5Line } from "@remixicon/react"
import Reveal from "../Animate/Reveal"
import Typewriter from "../Animate/Typewriter"
import SubmitRequest from "@/components/Modal/SubmitRequest"
import { Button } from "../ui/button"
export default function Services(){
    const btnTrgr=(<Button className="flex mt-3 text-[#0073fe] font-semibold absolute bottom-6
                    hover:text-[#0755b4] active:text-[#0755b4] dark:text-[#4dc1ff] 
                    dark:hover:text-[#2479e8] dark:active:text-[#2479e8] bg-transparent text-md 
                    hover:bg-transparent active:bg-transparent cursor-pointer">Подробнее <RiArrowRightLine size={25}/></Button>)
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <Reveal>
            <div className="grid grid-cols-1 xl:grid-cols-6 items-center">
                <div className="xl:col-span-5">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                        <Typewriter text="Наши услуги"/>
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Создание сайтов под ключ</h2>
                    <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                        Полный цикл - от идеи до роста вашего бизнеса. Берем на себя все этапы, чтобы вы получили
                        готовый инстумент для привлечения клиентов.
                    </p>
                </div>
                <div className="justify-self-end">
                    <Link href="/services" className="justify-self-center font-semibold flex text-sm xl:text-lg px-5 py-3 md:px-7 md:py-4 mt-3 
                    items-center gap-2 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                    hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
                    hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white dark:bg-[#2a2a2c] dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]">Все услуги <RiArrowRightLine size={25}/>
                    </Link>
                </div>
            </div>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                <Reveal delay={0.1}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-transparent dark:border-2 px-5 py-7 rounded-3xl relative min-h-[320px]">
                    <RiComputerLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Корпоративные сайты</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm min-h-[85px] mb-10 dark:text-gray-300">Создание сайтов для компаний любого масштаба</p>
                    <SubmitRequest buttonTrigger={btnTrgr} projectType="Корпоративные сайты" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке корпоративного сайта."/>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-transparent dark:border-2 px-5 py-7 rounded-3xl relative min-h-[320px]">
                    <RiSpaceShipLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Лендинги</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm min-h-[85px] mb-10 dark:text-gray-300">Продающие страницы для запуска продуктов и услуг</p>
                    <SubmitRequest buttonTrigger={btnTrgr} projectType="Лендинг" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке лендинга."/>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-transparent dark:border-2 px-5 py-7 rounded-3xl relative min-h-[320px]">
                    <RiShoppingBasketLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Интернет- магазины</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm min-h-[85px] mb-10 dark:text-gray-300">Сайт под ключ с оплатой, доставкой и управлением</p>
                    <SubmitRequest buttonTrigger={btnTrgr} projectType="Интернет магазин" projectDescription="Здравствуйте! Я хочу узнать подробнее о разработке интернет магазина."/>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-transparent dark:border-2 px-5 py-7 rounded-3xl relative min-h-[320px]">
                    <RiRecycleLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Редизайн сайтов</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm min-h-[85px] mb-10 dark:text-gray-300">Обновим дизайн и структуру, повысим конверсию</p>
                    <SubmitRequest buttonTrigger={btnTrgr} projectType="Редизайн сайтов" projectDescription="Здравствуйте! Я хочу рассмотреть услугу обновления сайта."/>
                </div>
                </Reveal>
                <Reveal delay={0.5}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-transparent dark:border-2 px-5 py-7 rounded-3xl relative min-h-[320px]">
                    <RiPuzzleLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Интеграции</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm min-h-[85px] mb-10 dark:text-gray-300">CRM, платежные системы, сервисы и API</p>
                    <SubmitRequest buttonTrigger={btnTrgr} projectType="Интеграции" projectDescription="Здравствуйте! Я хочу рассмотреть услугу интеграции."/>
                </div>
                </Reveal>
                <Reveal delay={0.6}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-transparent dark:border-2 px-5 py-7 rounded-3xl relative min-h-[320px]">
                    <RiSettings5Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Поддержка сайта</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm min-h-[85px] mb-10 dark:text-gray-300">Техническая поддержка, обновления и развитие сайта</p>
                    <SubmitRequest buttonTrigger={btnTrgr} projectType="Поддержка сайта" projectDescription="Здравствуйте! Я хочу рассмотреть услугу поддержки сайта."/>
                </div>
                </Reveal>
            </div>

        </section>
    )
}