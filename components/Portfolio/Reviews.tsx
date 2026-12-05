import { RiArrowRightLine } from "@remixicon/react"
import Link from "next/link"
import Image from "next/image"
import ava01 from "@/public/ava01.png"
import ava02 from "@/public/ava02.png"
import ava03 from "@/public/ava03.png"
import Reveal from "../Animate/Reveal"
import Typewriter from "../Animate/Typewriter"
export default function Reviews(){
    return(
        <section className="flex flex-col my-5 mt-[50px] mb-10 mx-3">
            <Reveal>
            <div>
                <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                    <Typewriter text="Что говорят клиенты"/>
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Нам доверяют</h2>
            </div>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-3 gap-5">
                <Reveal delay={0.1}>
                <div className="px-5 py-4 rounded-xl bg-white dark:bg-transparent dark:border-2">
                    <div className="flex">
                        <Image src={ava01} alt="Алексей Воронов"
                        className="w-15 h-15"/>
                        <div className="ms-2 flex flex-col justify-center">
                            <h5 className="text-sm font-semibold">Алексей Воронов</h5>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Генеральный директор, СтройПлюс</p>
                        </div>
                    </div>
                    <p className="text-gray-700 mt-2 dark:text-gray-300">
                        Команда baraquda studio полностью взяла на себя разработку нашего сайта.
                        Результат превзошел ожидания - заявки увеличились в разы, 
                        а сайт отлично отражает наш подход к работе.
                    </p>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="px-5 py-4 rounded-xl bg-white dark:bg-transparent dark:border-2">
                    <div className="flex">
                        <Image src={ava02} alt="Екатерина Смирнова"
                        className="w-15 h-15"/>
                        <div className="ms-2 flex flex-col justify-center">
                            <h5 className="text-sm font-semibold">Екатерина Смирнова</h5>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Основатель, AURA Beauty</p>
                        </div>
                    </div>
                    <p className="text-gray-700 mt-2 dark:text-gray-300">
                        Очень довольны сотрудничеством! Получился стильный, современный 
                        интернет-магазин, который действительно продаем. Отдельное спасибо за 
                        поддержку после запуска.
                    </p>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="px-5 py-4 rounded-xl bg-white dark:bg-transparent dark:border-2">
                    <div className="flex">
                        <Image src={ava03} alt="Михаил Кузнецов"
                        className="w-15 h-15"/>
                        <div className="ms-2 flex flex-col justify-center">
                            <h5 className="text-sm font-semibold">Михаил Кузнецов</h5>
                            <p className="text-sm text-gray-600 dark:text-gray-300">Коммерческий директор, ЛогистикТранс</p>
                        </div>
                    </div>
                    <p className="text-gray-700 mt-2 dark:text-gray-300">
                        Профессиональный подход, четкие сроки и отличная коммуникация. 
                        Ребята быстро разобрались в наших задачах и предложили
                        оптимальное решение. Рекомендуем как надежного партнера.
                    </p>
                </div>
                </Reveal>
            </div>
        </section>
    )
}