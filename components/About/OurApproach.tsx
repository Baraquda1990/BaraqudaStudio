import Link from "next/link"
import { RiArrowRightLine,RiCompass3Line,RiQuillPenLine,RiHashtag,RiSettings5Line,RiShieldLine } from "@remixicon/react"
export default function OurApproach(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <div>
                <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">Наш подход</p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Прозрачный процесс и внимание к деталям</h2>
                <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                    Мы верим, что успешный проект - это результат продуманной стратегии, 
                    сильной команды и открытого диалога с клиентом.
                </p>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-2">
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[210px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-5 items-center">
                        <div><RiCompass3Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <h3 className="text-[16px] font-semibold">Стратегия</h3>
                    </div>
                    <div className="flex justify-between items-end absolute bottom-10 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Предлагаем оптимальное решение</p>
                        <Link href="" className="justify-self-center text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[210px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-5 items-center">
                        <div><RiQuillPenLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <h3 className="text-[16px] font-semibold">Дизайн</h3>
                    </div>
                    <div className="flex justify-between items-end absolute bottom-10 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Создаем современный и удобный интерфейс</p>
                        <Link href="" className="justify-self-center text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[210px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-5 items-center">
                        <div><RiHashtag size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <h3 className="text-[16px] font-semibold">Разработка</h3>
                    </div>
                    <div className="flex justify-between items-end absolute bottom-10 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Пишем чистый и надежный код</p>
                        <Link href="" className="justify-self-center text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[210px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-5 items-center">
                        <div><RiSettings5Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <h3 className="text-[16px] font-semibold">Автоматизация</h3>
                    </div>
                    <div className="flex justify-between items-end absolute bottom-10 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Внедряем инструменты, которые экономят время и деньги</p>
                        <Link href="" className="justify-self-center text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[210px] dark:bg-transparent dark:border-2">
                    <div className="flex space-x-5 items-center">
                        <div><RiShieldLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/></div>
                        <h3 className="text-[16px] font-semibold">Поддержка</h3>
                    </div>
                    <div className="flex justify-between items-end absolute bottom-10 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Остаемся на связи и помогаем развивать проект</p>
                        <Link href="" className="justify-self-center text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
            </div>


        </section>
    )
}