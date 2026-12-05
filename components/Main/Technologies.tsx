import Link from "next/link"
import { RiArrowRightLine,RiComputerLine,RiSpaceShipLine,RiShoppingBasketLine,RiRecycleLine,RiPuzzleLine,RiSettings5Line } from "@remixicon/react"
import Reveal from "../Animate/Reveal"
import Typewriter from "../Animate/Typewriter"
import Image from "next/image"
import next from "@/public/next.png"
import django from "@/public/django.png"
import flutter from "@/public/flutter.png"
import qt from "@/public/qt.png"
import selenium from "@/public/selenium.png"
import aiogramm from "@/public/aiogramm.png"
export default function Technologies(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <Reveal>
            <div>
                <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                    <Typewriter text="Технологии"/>
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Современные технологии</h2>
                <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                    Используем проверенные интрументы и актуальные фреймворки для создания быстрых, масштабируемых и надежных решений.
                </p>
            </div>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                <Reveal delay={0.1}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-gray-500 dark:border-2 px-5 py-7 rounded-3xl min-h-[270px] text-center items-center">
                    <Image src={next} alt="Next.js" width={80}/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[30px]">Next.js</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm mb-3 dark:text-gray-300">Современные веб-приложения</p>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-gray-500 dark:border-2 px-5 py-7 rounded-3xl min-h-[270px] text-center items-center">
                    <Image src={django} alt="django" width={80}/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[30px]">Django</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm mb-3 dark:text-gray-300">Надежный backend</p>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-gray-500 dark:border-2 px-5 py-7 rounded-3xl min-h-[270px] text-center items-center">
                    <Image src={flutter} alt="flutter" width={80}/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[30px]">Flutter</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm mb-3 dark:text-gray-300">Кроссплатформенные приложения</p>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-gray-500 dark:border-2 px-5 py-7 rounded-3xl min-h-[270px] text-center items-center">
                    <Image src={qt} alt="qt" width={80}/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[30px]">PyQt</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm mb-3 dark:text-gray-300">Десктоп-приложения на Python</p>
                </div>
                </Reveal>
                <Reveal delay={0.5}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-gray-500 dark:border-2 px-5 py-7 rounded-3xl min-h-[270px] text-center items-center">
                    <Image src={selenium} alt="selenium" width={80}/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[30px]">Selenium</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm mb-3 dark:text-gray-300">Автоматизация и тестирование</p>
                </div>
                </Reveal>
                <Reveal delay={0.6}>
                <div className="flex flex-col space-y-2 bg-white dark:bg-gray-500 dark:border-2 px-5 py-7 rounded-3xl min-h-[270px] text-center items-center">
                    <Image src={aiogramm} alt="aiogramm" width={80}/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[30px]">Aiogramm</h3>
                    <p className="text-[#3b4d65] dark:text-white text-sm mb-3 dark:text-gray-300">Telegram-боты на Python</p>
                </div>
                </Reveal>
            </div>

        </section>
    )
}