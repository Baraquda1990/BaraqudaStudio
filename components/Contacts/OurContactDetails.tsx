import Link from "next/link"
import { RiArrowRightLine,RiPhoneLine,RiMailLine,RiTelegram2Line,RiMapPinLine,RiBubbleChartLine,RiInstagramLine,RiYoutubeLine,RiBehanceLine,RiGlobalLine } from "@remixicon/react"
export default function OurContactDetails(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <div className="grid grid-cols-1 xl:grid-cols-6 items-center">
                <div className="xl:col-span-4">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">Наши контакты</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Свяжитесь с нами удобным способом</h2>
                    <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                        Мы открыты к новым проектам, партнерству и интересным задачам.
                        Выберите любой удобный канал связи - и мы ответим в ближайшее время.
                    </p>
                </div>
                <div className="justify-self-end xl:col-span-2">
                    <Link href="" className="justify-self-center font-semibold flex text-sm xl:text-lg px-5 py-3 md:px-7 md:py-4 mt-3
                    items-center gap-2 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                    hover:bg-[#0073fe] transition duration-200 transform w-fit
                    hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white dark:bg-[#2a2a2c] dark:hover:bg-[#0073fe]">Получить консультацию <RiArrowRightLine size={25}/>
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">

                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiPhoneLine size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">Телефон</h4>
                            <a href="tel:+79991234567" className="text-lg text-[#0361fc] font-semibold block mt-1 dark:text-[#4dc1ff]">+7 (999) 123-45-67</a>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Пн-Вс</p>
                            <Link href="" className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiMailLine size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">E-mail</h4>
                            <a href="mailto:hello@baraquda.studio" className="sm:text-lg text-[#0361fc] font-semibold block mt-1 dark:text-[#4dc1ff]">hello@baraquda.studio</a>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Отвечаем в течение <br/> 1 рабочего часа</p>
                            <Link href="" className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiTelegram2Line size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">Telegram</h4>
                            <a href="https://t.me/your_username" target="_blank" rel="noopener noreferrer" 
                                className="text-lg text-[#0361fc] font-semibold block mt-1 dark:text-[#4dc1ff]">@baraquda_studio</a>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Быстрая связь <br/>и обсуждение ваших задач</p>
                            <Link href="" className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiMapPinLine size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">Адрес</h4>
                            <a href="https://www.google.com/maps/search/?api=1&query=Almaty" target="_blank" rel="noopener noreferrer" 
                                className="text-lg text-[#0361fc] font-semibold block mt-1 dark:text-[#4dc1ff]">г.Астана,<br/>ул.Дамира Грандмастера, 89</a>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Встречи по договоренности</p>
                            <Link href="" className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiBubbleChartLine size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">Соцсети</h4>
                            <div className="grid grid-cols-3 sm:grid-cols-5 space-x-2">
                                <a href="https://t.me/your_username" target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff]"><RiTelegram2Line size={32}/></a>
                            
                                <a href="https://www.instagram.com/your_username/" target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff]"><RiInstagramLine size={32}/></a>

                                <a href="https://www.youtube.com/@your_username" target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff]"><RiYoutubeLine size={32}/></a>
                            
                                <a href="https://www.behance.net/your_username" target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff]"><RiBehanceLine size={32}/></a>
                            
                                <a href="https://" target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff]"><RiGlobalLine size={32}/></a>                        
                            </div>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Следите за новостями и кейсами</p>
                            <Link href="" className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiMapPinLine size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">График работы</h4>
                            <a href="https://www.google.com/maps/search/?api=1&query=Almaty" target="_blank" rel="noopener noreferrer" 
                                className="text-lg text-[#0361fc] font-semibold block mt-1 dark:text-[#4dc1ff]">Пн.-Вс.</a>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Всегда на связи</p>
                            <Link href="" className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}