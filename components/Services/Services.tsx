import Link from "next/link"
import { RiArrowRightLine,RiComputerLine,RiSpaceShipLine,RiShoppingBasketLine,RiGroupLine,RiSmartphoneLine,RiRecycleLine,RiEqualizerLine,RiPuzzleLine,RiFileList2Line,RiSettings5Line,RiTelegram2Line,RiDatabase2Line } from "@remixicon/react"
export default function ServicesServices(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <div className="grid grid-cols-1 xl:grid-cols-6 items-center">
                <div className="xl:col-span-4">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">Наши услуги</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Полный спектр услуг для вашего бизнеса</h2>
                    <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                        От создания сайтов до сложных автоматизаций и приложений. Берем на себя все этапы 
                        от идеи и проектирования до запуска и сопровождения.
                    </p>
                </div>
                <div className="justify-self-end xl:col-span-2">
                    <Link href="" className="justify-self-center text-lg font-semibold flex text-sm xl:text-lg px-5 py-3 md:px-7 md:py-4 mt-3
                    items-center gap-2 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                    hover:bg-[#0073fe] transition duration-200 transform w-fit
                    hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white dark:bg-[#2a2a2c] dark:hover:bg-[#0073fe]">Получить консультацию <RiArrowRightLine size={25}/>
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiComputerLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Разработка корпоративных сайтов</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Надежные сайты для компаний любого масштаба</p>
                        
                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiSpaceShipLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Лендинги</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Продающие страницы для запуска продуктов и услуг</p>
                        
                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiShoppingBasketLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Интернет- магазины</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Сайты с оплатой, доставкой и удобным управлением</p>

                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiRecycleLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Редизайн сайтов</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Обновим дизайн и структуру, повысим конверсию</p>

                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiPuzzleLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Интеграции</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">CRM, платежные системы, сервисы и API</p>

                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiSettings5Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Поддержка</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Техническая поддержка, обновления и развитие сайта</p>

                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiDatabase2Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Парсинг</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Сбор и структурирование данных с любых источников</p>

                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiTelegram2Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Телеграм-боты</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Боты для продаж, поддержки и автоматизации</p>

                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiSettings5Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Боты автоматизации браузера</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Автоматизация действий в браузере</p>

                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiFileList2Line size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Боты автоматизации рутинных задач</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Сокращаем рутину, экономим ваше время</p>

                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiGroupLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">CRM-системы</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Внедрение и настройка CRM для эффективных продаж</p>

                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiEqualizerLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Администрирование</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Настройка серверов, доменов, почты и инфраструктуры</p>

                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiSmartphoneLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Разработка приложений <br/> для Android и iOS</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Современные мобильные приложения для вашего бизнеса</p>

                        <Link href="" className="text-lg font-semibold flex 
                            items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                            hover:bg-[#0073fe] transition duration-200 transform w-fit
                            hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                            target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative h-[240px] dark:bg-transparent dark:border-2">
                    <RiComputerLine size={50} className="text-[#0073fe] dark:text-[#4dc1ff]"/>
                    <h3 className="text-[16px] font-semibold mt-3 min-h-[50px]">Разработка <br/> под Windows и Linux</h3>
                    <div className="flex items-end justify-between absolute bottom-5 left-0 right-0 px-5 space-x-1">
                        <p className="text-[#3b4d65] text-sm dark:text-gray-300">Десктопные приложения и системные решения любой сложности</p>

                        <Link href="" className="text-lg font-semibold flex 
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