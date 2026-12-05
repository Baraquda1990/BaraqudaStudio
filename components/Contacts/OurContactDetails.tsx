import Link from "next/link"
import { RiArrowRightLine,RiPhoneLine,RiMailLine,RiTelegram2Line,RiMapPinLine,RiBubbleChartLine,
    RiInstagramLine,RiYoutubeLine,RiBehanceLine,RiGlobalLine,RiWhatsappLine,RiMailSendLine } from "@remixicon/react"
import Reveal from "../Animate/Reveal"
import Typewriter from "../Animate/Typewriter"
import { Button } from "../ui/button"
import SubmitRequest from "@/components/Modal/SubmitRequest"
export default function OurContactDetails(){
    const btnTrgr=(
        <Button className="justify-self-center font-semibold flex text-sm xl:text-lg px-7 py-7 mt-3
            items-center gap-2 rounded-full text-[#0073fe] border-2 border-[#9ec8fc] bg-transparent
            hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit cursor-pointer
            hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white dark:bg-[#2a2a2c] 
            dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]"
            >Получить консультацию <RiArrowRightLine size={25}/>
        </Button>
    )
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <Reveal>
            <div className="grid grid-cols-1 xl:grid-cols-6 items-center">
                <div className="xl:col-span-4">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                        <Typewriter text="Наши контакты"/>
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Свяжитесь с нами удобным способом</h2>
                    <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                        Мы открыты к новым проектам, партнерству и интересным задачам.
                        Выберите любой удобный канал связи - и мы ответим в ближайшее время.
                    </p>
                </div>
                <div className="justify-self-end xl:col-span-2">
                    <SubmitRequest buttonTrigger={btnTrgr} projectDescription="Здравствуйте, я хочу получить консультацию."/>
                </div>
            </div>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
                <Reveal delay={0.1}>
                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiPhoneLine size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">Телефон</h4>
                            <a href="tel:+77751843819" className="text-lg text-[#0361fc] font-semibold block mt-1 dark:text-[#4dc1ff]">+7 775 184 38 19</a>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Пн-Вс</p>
                            <Link href="tel:+77751843819" className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.2}>
                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiMailLine size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">E-mail</h4>
                            <a href="mailto:damir.gilmanov2015@yandex.ru?subject=Обсуждение%20проекта&body=Здравствуйте!%0A%0AХочу%20обсудить%20с%20вами%20проект.%20Буду%20рад%20обсудить%20детали." className="sm:text-lg text-[#0361fc] font-semibold block mt-1 dark:text-[#4dc1ff]">damir.gilmanov2015@yandex.ru</a>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Отвечаем в течение <br/> 1 рабочего часа</p>
                            <Link href="mailto:damir.gilmanov2015@yandex.ru?subject=Обсуждение%20проекта&body=Здравствуйте!%0A%0AХочу%20обсудить%20с%20вами%20проект.%20Буду%20рад%20обсудить%20детали." className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.3}>
                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiTelegram2Line size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">Telegram</h4>
                            <a href="https://t.me/DanilSurov89?text=Здравствуйте!%20Хочу%20обсудить%20с%20вами%20проект." target="_blank" rel="noopener noreferrer" 
                                className="text-lg text-[#0361fc] font-semibold block mt-1 dark:text-[#4dc1ff]">@DanilSurov89</a>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Быстрая связь <br/>и обсуждение ваших задач</p>
                            <Link href="https://t.me/DanilSurov89?text=Здравствуйте!%20Хочу%20обсудить%20с%20вами%20проект." className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.4}>
                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiMapPinLine size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">Адрес</h4>
                            <a href="https://maps.app.goo.gl/ErWXhXTgominKgRA9" target="_blank" rel="noopener noreferrer" 
                                className="text-lg text-[#0361fc] font-semibold block mt-1 dark:text-[#4dc1ff]">г.Актобе,<br/>ул.101 стр.Бригады, 10Б</a>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Встречи по договоренности</p>
                            <Link href="https://maps.app.goo.gl/ErWXhXTgominKgRA9" className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.5}>
                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiBubbleChartLine size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">Соцсети</h4>
                            <div className="grid grid-cols-3 sm:grid-cols-5 space-x-2">
                                <a href="https://t.me/DanilSurov89?text=Здравствуйте!%20Хочу%20обсудить%20с%20вами%20проект." target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] active:text-[#0361fc] 
                                font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff] dark:active:text-[#4dc1ff]">
                                    <RiTelegram2Line size={32}/></a>
                                
                                <a href="https://wa.me/77751843819?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D1%8F%20%D1%85%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C%20%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%20..." target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] active:text-[#0361fc] 
                                font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff] dark:active:text-[#4dc1ff]">
                                    <RiWhatsappLine size={32}/></a>

                                <a href="mailto:damir.gilmanov2015@yandex.ru?subject=Обсуждение%20проекта&body=Здравствуйте!%0A%0AХочу%20обсудить%20с%20вами%20проект.%20Буду%20рад%20обсудить%20детали." target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] active:text-[#0361fc] 
                                font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff] dark:active:text-[#4dc1ff]">
                                    <RiMailSendLine size={32}/></a>

                                {/*<a href="https://www.instagram.com/your_username/" target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] active:text-[#0361fc] font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff] dark:active:text-[#4dc1ff]"><RiInstagramLine size={32}/></a>

                                <a href="https://www.youtube.com/@your_username" target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] active:text-[#0361fc] font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff] dark:active:text-[#4dc1ff]"><RiYoutubeLine size={32}/></a>
                            
                                <a href="https://www.behance.net/your_username" target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] active:text-[#0361fc] font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff] dark:active:text-[#4dc1ff]"><RiBehanceLine size={32}/></a>
                            
                                <a href="https://" target="_blank" rel="noopener noreferrer" 
                                className="text-gray-500 dark:text-gray-300 hover:text-[#0361fc] active:text-[#0361fc] font-semibold block mt-1 transition duration-300 dark:hover:text-[#4dc1ff] dark:active:text-[#4dc1ff]"><RiGlobalLine size={32}/></a>*/}
                            </div>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Следите за новостями и кейсами</p>
                            <Link href="https://t.me/DanilSurov89?text=Здравствуйте!%20Хочу%20обсудить%20с%20вами%20проект." className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>
                </Reveal>
                <Reveal delay={0.6}>
                <div className="grid grid-cols-[auto_1fr] bg-white p-4 rounded-2xl min-h-[200px] relative dark:bg-transparent dark:border-2">
                    <div className="text-[#0361fc] ms-2 me-5 dark:text-[#4dc1ff]"><RiMapPinLine size={45}/></div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold">График работы</h4>
                            <a href="tel:+77751843819" target="_blank" rel="noopener noreferrer" 
                                className="text-lg text-[#0361fc] font-semibold block mt-1 dark:text-[#4dc1ff]">Пн.-Вс.</a>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-sm text-gray-500 dark:text-gray-300 self-center">Всегда на связи</p>
                            <Link href="tel:+77751843819" className="text-lg font-semibold flex 
                                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                                hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
                                hover:border-[#0073fe] hover:text-white dark:bg-[#2a2a2c] dark:text-white dark:border-white dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]"
                                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
                            </Link>
                        </div>
                    </div>
                </div>
                </Reveal>
            </div>
        </section>
    )
}