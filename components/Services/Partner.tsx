import { RiGroupLine,RiFlashlightLine,RiEyeLine,RiShieldLine,RiSettings5Line,RiBarChart2Line } from "@remixicon/react"
import Reveal from "../Animate/Reveal"
import Typewriter from "../Animate/Typewriter"
export default function Partner(){
    return(
        <section className="flex flex-col my-5 mt-[50px] mx-3">
            <Reveal>
            <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                <Typewriter text="Почему выбирают нас"/>
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Надежный партнер для вашего бизнеса</h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                <Reveal delay={0.1}>
                <div className="flex items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-3 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]">
                        <RiGroupLine size={30}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Индивидуальный подход</h3>
                        <p className="text-sm mt-2 dark:text-gray-300">Решения под ваши цели и задачи</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-3 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]">
                        <RiFlashlightLine size={30}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Современные технологии</h3>
                        <p className="text-sm mt-2 dark:text-gray-300">Используем актуальные иструменты и практики</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-3 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]">
                        <RiEyeLine size={30}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Прозрачная работа</h3>
                        <p className="text-sm mt-2 dark:text-gray-300">Чёткие сроки, понятные этапы и регулярные отчеты</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="flex items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-3 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]">
                        <RiShieldLine size={30}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Поддержка после запуска</h3>
                        <p className="text-sm mt-2 dark:text-gray-300">Всегда на связи и помогаем развиваться</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.5}>
                <div className="flex items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-3 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]">
                        <RiSettings5Line size={30}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Автоматизация процессов</h3>
                        <p className="text-sm mt-2 dark:text-gray-300">Экономим ваше время и ресурсы</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.6}>
                <div className="flex items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-3 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]">
                        <RiBarChart2Line size={30}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Решения для роста бизнеса</h3>
                        <p className="text-sm mt-2 dark:text-gray-300">Создаем продукты, которые приносят результаты</p>
                    </div>
                </div>
                </Reveal>
            </div>
        </section>
    )
}