import { RiArrowRightLine,RiArrowDownLine } from "@remixicon/react"
import Reveal from "../Animate/Reveal"
import Typewriter from "../Animate/Typewriter"
export default function HowWeWorkAbout(){
    return(
        <section className="flex flex-col mt-8 mb-15 mx-3">
            <Reveal>
            <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                <Typewriter text="Как мы работаем"/>
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Простой и понятный процесс</h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-4 gap-2">
                <Reveal delay={0.1}>
                <div className="flex flex-col sm:flex-row items-center space-x-1 min-h-[150px]">
                    <div className="rounded-full text-[#005ff9] text-4xl 
                    font-bold bg-[#cde6fa] border-4 border-white min-w-[90px] min-h-[90px]
                    flex items-center justify-center dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]"><span>01</span></div>
                    <div className="flex flex-col items-center sm:items-start">
                        <h4 className="text-xl font-bold text-center sm:text-start">Обсуждаем задачу</h4>
                        <p className="text-[#464646] text-sm dark:text-gray-300 w-[200px] text-center sm:w-full sm:text-left">Погружаемся в ваши цели и предлагаем решение</p>
                    </div>
                    <div className="text-[#005ff9] dark:text-[#4dc1ff]">
                        <RiArrowRightLine size={40} className="hidden sm:block"/>
                        <RiArrowDownLine size={40} className="sm:hidden my-2"/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="flex flex-col sm:flex-row items-center space-x-1 min-h-[150px]">
                    <div className="rounded-full text-[#005ff9] text-4xl 
                    font-bold bg-[#cde6fa] border-4 border-white min-w-[90px] min-h-[90px]
                    flex items-center justify-center dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]"><span>02</span></div>
                    <div className="flex flex-col items-center sm:items-start">
                        <h4 className="text-xl font-bold text-center sm:text-start">Планируем проект</h4>
                        <p className="text-[#464646] text-sm dark:text-gray-300 w-[200px] text-center sm:w-full sm:text-left">Согласовываем объем, сроки и этапы реализации</p>
                    </div>
                    <div className="text-[#005ff9] dark:text-[#4dc1ff]">
                        <RiArrowRightLine size={40} className="hidden lg:block"/>
                        <RiArrowDownLine size={40} className="sm:hidden my-2"/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="flex flex-col sm:flex-row items-center space-x-1 min-h-[150px]">
                    <div className="rounded-full text-[#005ff9] text-4xl 
                    font-bold bg-[#cde6fa] border-4 border-white min-w-[90px] min-h-[90px]
                    flex items-center justify-center dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]"><span>03</span></div>
                    <div className="flex flex-col items-center sm:items-start">
                        <h4 className="text-xl font-bold text-center sm:text-start">Реализуем</h4>
                        <p className="text-[#464646] text-sm dark:text-gray-300 w-[200px] text-center sm:w-full sm:text-left">Создаем продукт, тестируем и показываем промежуточные результаты</p>
                    </div>
                    <div className="text-[#005ff9] dark:text-[#4dc1ff]">
                        <RiArrowRightLine size={40} className="hidden sm:block"/>
                        <RiArrowDownLine size={40} className="sm:hidden my-2"/>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="flex flex-col sm:flex-row items-center space-x-1 min-h-[150px]">
                    <div className="rounded-full text-[#005ff9] text-4xl 
                    font-bold bg-[#cde6fa] border-4 border-white min-w-[90px] min-h-[90px]
                    flex items-center justify-center dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]"><span>04</span></div>
                    <div className="flex flex-col items-center sm:items-start">
                        <h4 className="text-xl font-bold text-center sm:text-start">Запускаем и поддерживаем</h4>
                        <p className="text-[#464646] text-sm dark:text-gray-300 w-[200px] text-center sm:w-full sm:text-left">Публикуем проект и остаемся на связи для дальнейшего развития</p>
                    </div>
                </div>
                </Reveal>
            </div>

        </section>
    )
}