import { RiEyeLine,RiShieldLine,RiDiamondLine,RiFlashlightLine,RiStarLine } from "@remixicon/react"
import Reveal from "../Animate/Reveal"
import Typewriter from "../Animate/Typewriter"
export default function ChooseUs(){
    return(
        <section className="flex flex-col my-5 mt-[50px] mx-3">
            <Reveal>
            <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                <Typewriter text="Почему выбирают нас"/>
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Больше, чем просто разработка</h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2 mt-6">
                <Reveal delay={0.1}>
                <div className="flex items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-2 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff] dark:border-3">
                        <RiDiamondLine size={30}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Понимаем бизнес</h3>
                        <p className="text-sm mt-2 dark:text-gray-300">Говорим на языке выших задач</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-2 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff] dark:border-3">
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
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-2 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff] dark:border-3">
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
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-2 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff] dark:border-3">
                        <RiShieldLine size={30}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Надежное партнерство</h3>
                        <p className="text-sm mt-2 dark:text-gray-300">Долгострочные отношения и поддержка</p>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.5}>
                <div className="flex items-start space-x-1">
                    <div className="p-3 bg-white rounded-full text-[#0053fc] border border-2 border-[#dff1ff] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff] dark:border-3">
                        <RiStarLine size={30}/>
                    </div>
                    <div>
                        <h3 className="font-semibold">Реальные результаты</h3>
                        <p className="text-sm mt-2 dark:text-gray-300">Наши решения помогают бизнесу расти</p>
                    </div>
                </div>
                </Reveal>
            </div>
        </section>
    )
}