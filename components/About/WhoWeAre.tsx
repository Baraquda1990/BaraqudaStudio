import Link from "next/link"
import Image from "next/image"
import {RiFocus2Line,RiVipDiamondLine,RiGroupLine,RiArrowRightLine} from "@remixicon/react"
export default function WhoWeAre(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <div className="grid grid-cols-1 xl:grid-cols-6 items-center">
                <div className="xl:col-span-4">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">Кто мы</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">
                        Baraquda studio - команда, которая создает цифровые решения для роста бизнеса
                    </h2>
                    <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                        Мы объединили экспертизу в разработке, дизайне и автоматизации, 
                        чтобы помогать компаниям разных масштабов быть эффективнее и цифровом мире.
                    </p>
                </div>
                <div className="justify-self-end xl:col-span-2">
                    <Link href="" className="justify-self-center font-semibold flex text-sm xl:text-lg px-5 py-3 md:px-7 md:py-4 mt-3
                    items-center gap-2 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                    hover:bg-[#0073fe] transition duration-200 transform w-fit
                    hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white dark:bg-[#2a2a2c] dark:hover:bg-[#0073fe]">Наша история <RiArrowRightLine size={25}/>
                    </Link>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                <div className="flex space-x-5 bg-white px-3 py-3 rounded-3xl dark:bg-transparent dark:border-2">
                    <div className="p-3 rounded-full border dark:border-3 border-gray-200 self-start text-[#0360fe] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]">
                        <RiVipDiamondLine size={40}/>
                    </div>
                    <div className="flex flex-col my-3">
                        <h5 className="font-bold mb-2">Опыт и экспертиза</h5>
                        <p className="dark:text-gray-300">Более 7 лет создаем цифровые решения для компаний из разных сфер -
                            от стартапов до крупного бизнеса.
                        `</p>
                    </div>
                </div>

                <div className="flex space-x-5 bg-white px-3 py-3 rounded-3xl dark:bg-transparent dark:border-2">
                    <div className="p-3 rounded-full border dark:border-3 border-gray-200 self-start text-[#0360fe] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]">
                        <RiGroupLine size={40}/>
                    </div>
                    <div className="flex flex-col my-3">
                        <h5 className="font-bold mb-2">Комплексная команда</h5>
                        <p className="dark:text-gray-300">Объединяем стратегов, дизайнеров, разработчиков и специалистов по 
                            автоматизации, чтобы закрывать все задачи под ключ.
                        `</p>
                    </div>
                </div>

                <div className="flex space-x-5 bg-white px-3 py-3 rounded-3xl dark:bg-transparent dark:border-2">
                    <div className="p-3 rounded-full border dark:border-3 border-gray-200 self-start text-[#0360fe] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]">
                        <RiFocus2Line size={40}/>
                    </div>
                    <div className="flex flex-col my-3">
                        <h5 className="font-bold mb-2">Фокус на результате</h5>
                        <p className="dark:text-gray-300">Для нас важны не просто красивые решения, а реальные бизнес-результаты:
                            рост продаж, автоматизация процессов и удовлетворенные клиенты.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}