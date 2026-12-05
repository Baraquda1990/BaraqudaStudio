import Image from "next/image"
import banerContacts from "@/public/banerContacts.png"
import BreadcrumbContacts from "./Breadcrumb"
import {RiShieldLine,RiVipDiamondLine,RiSettings5Line,RiFlashlightLine,RiChat1Line,RiGroupLine,RiTimeLine} from "@remixicon/react"
import Reveal from "../Animate/Reveal"
export default function BanerContacts(){
    return(
        <section className="flex flex-col my-5 space-y-5 mt-[60px] px-8">
            <div className="relative md:absolute md:right-0 md:top-0 -z-10 self-center w-[60vw] md:w-[45vw]">
                <Image src={banerContacts} alt="" className="h-auto w-full" preload/>
            </div>
            <Reveal>
            <BreadcrumbContacts/>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">Контакты</h1>
            <p className="lg:text-lg/8 max-w-[500px] mt-5 dark:text-gray-300">
                Обсудим ваш проект, ответим на вопросы и подберем оптимальное решение.
                Выберите удобный способ связи - мы всегда на связи.
            </p>
            </Reveal>
            <div className="grid md:grid-cols-2 2xl:grid-cols-4 items-center min-h-[100px] mt-10 max-w-[60vw] gap-3 xl:gap-1">
                <Reveal delay={0.1}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiFlashlightLine size={45}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Быстрая связь</h3>
                        <p className="text-sm dark:text-gray-300">Отвечаем в течение 1 часа</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiChat1Line size={45}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Удобные каналы</h3>
                        <p className="text-sm dark:text-gray-300">Телефон, E-mail, Telegram, соцсети</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiGroupLine size={45}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Консультация по проекту</h3>
                        <p className="text-sm dark:text-gray-300">Обсудим задачи и предложим решение</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="flex space-x-2 items-center">
                    <div className="text-[#0679fd] p-3 md:p-4 bg-[#d4eafd] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]
                    border-[#c3e0ff] border-3 rounded-2xl">
                        <RiTimeLine size={45}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">На связи 24/7</h3>
                        <p className="text-sm dark:text-gray-300">Пн-Вс</p>
                    </div>
                </div>
                </Reveal>
            </div>
        </section>
    )
}