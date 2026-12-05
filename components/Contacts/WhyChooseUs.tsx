import { RiChat1Line,RiListCheck,RiFlashlightLine,RiShieldLine,RiSettings5Line,RiStarLine } from "@remixicon/react"
import Reveal from "../Animate/Reveal"
import Typewriter from "../Animate/Typewriter"
export default function WhyChooseUs(){
    return(
        <section className="flex flex-col my-5 mt-[50px] mx-3">
            <Reveal>
            <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                <Typewriter text="Почему выбирают нас"/>
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Почему удобно работать с нами</h2>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mt-2">
                <Reveal delay={0.1}>
                <div className="flex xl:flex-col items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-2 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff] dark:border-3">
                        <RiChat1Line size={30}/>
                    </div>
                    <div className="flex flex-col justify-center h-full">
                        <h3 className="font-semibold xl:mt-2">Прозрачная коммуникация</h3>
                        <p className="text-sm mt-1 dark:text-gray-300">Всегда на связи и понятные ответы</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex xl:flex-col items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-2 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff] dark:border-3">
                        <RiListCheck size={30}/>
                    </div>
                    <div className="flex flex-col justify-center h-full">
                        <h3 className="font-semibold xl:mt-2">Фиксированные этапы</h3>
                        <p className="text-sm mt-1 dark:text-gray-300">Четкий план и понятные сроки реализации</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex xl:flex-col items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-2 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff] dark:border-3">
                        <RiFlashlightLine size={30}/>
                    </div>
                    <div className="flex flex-col justify-center h-full">
                        <h3 className="font-semibold xl:mt-2">Быстрая обратная связь</h3>
                        <p className="text-sm mt-1 dark:text-gray-300">Отвечаем в течение 1 часа</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="flex xl:flex-col items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-2 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff] dark:border-3">
                        <RiShieldLine size={30}/>
                    </div>
                    <div className="flex flex-col justify-center h-full">
                        <h3 className="font-semibold xl:mt-2">Бизнес-подход</h3>
                        <p className="text-sm mt-1 dark:text-gray-300">Думаем о результатах вашего бизнеса</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.5}>
                <div className="flex xl:flex-col items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-2 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff] dark:border-3">
                        <RiSettings5Line size={30}/>
                    </div>
                    <div className="flex flex-col justify-center h-full">
                        <h3 className="font-semibold xl:mt-2">Поддержка после запуска</h3>
                        <p className="text-sm mt-1 dark:text-gray-300">Помогаем развиваться и масштабироваться</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.6}>
                <div className="flex xl:flex-col items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-2 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff] dark:border-3">
                        <RiStarLine size={30}/>
                    </div>
                    <div className="flex flex-col justify-center h-full">
                        <h3 className="font-semibold xl:mt-2">Индивидуальные решения</h3>
                        <p className="text-sm mt-1 dark:text-gray-300">Учитываем специфику вашего проекта</p>
                    </div>
                </div>
                </Reveal>
            </div>
        </section>
    )
}