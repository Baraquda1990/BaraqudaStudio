import programmer01 from "@/public/programmer01.jpg"
import programmer02 from "@/public/programmer02.jpg"
import Image from "next/image"
import Typewriter from "../Animate/Typewriter"
export default function OurTeam(){
    return(
        <section className="flex flex-col my-5 mt-[50px] mx-3">
            <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                <Typewriter text="Наша команда"/>
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Эксперты, которые делают ваш проект успешным</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-6">
                <div className="flex flex-col sm:flex-row space-x-2 bg-white rounded-2xl px-2 py-2 dark:bg-transparent dark:border-2">
                    <Image src={programmer01} alt="Данил Суров"
                    className="rounded-3xl ps-2 py-3 w-44 h-44 self-center sm:self-start"/>
                    <div className="flex flex-col justify-center">
                        <h3 className="font-bold">Данил Суров</h3>
                        <p className="text-sm text-gray-800 dark:text-gray-300">Сооснователь, технический директор</p>
                        <p className="text-sm text-gray-600 mt-2 dark:text-gray-300">
                            Отвечает за архитектуру решений, разработку и автоматизацию процессов.
                            Помогает превращать идеи в надежные и масштабируемые продукты.
                        </p>
                        <div className="mt-3 [&>p]:text-[11px] [&>p]:text-[#4e91fb] 
                        [&>p]:px-2 [&>p]:py-1 [&>p]:rounded-2xl [&>p]:bg-[#e9f5fd] [&>p]:min-w-[100px] 
                        [&>p]:float-left [&>p]:me-2 [&>p]:font-bold [&>p]:mt-1 
                        [&>p]:dark:bg-[#2a2a2c] [&>p]:dark:border-[#4dc1ff] [&>p]:dark:text-[#4dc1ff] [&>p]:dark:border-2">
                            <p>Веб-разработка</p>
                            <p>Автоматизация</p>
                            <p>Системные решения</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row space-x-2 bg-white rounded-2xl px-2 py-2 dark:bg-transparent dark:border-2">
                    <Image src={programmer02} alt="Екатерина Морозова"
                    className="rounded-3xl ps-2 py-3 w-44 h-44 self-center sm:self-start"/>
                    <div className="flex flex-col justify-center">
                        <h3 className="font-bold">Екатерина Морозова</h3>
                        <p className="text-sm text-gray-800 dark:text-gray-300">Сооснователь, креативный директор</p>
                        <p className="text-sm text-gray-600 mt-2 dark:text-gray-300">
                            Отвечает за дизайн, пользовательский опыт и развитие продуктов. 
                            Помогает создавать удобные и стильные решения, которые нравятся клиентам.
                        </p>
                        <div className="mt-3 [&>p]:text-[11px] [&>p]:text-[#4e91fb] 
                        [&>p]:px-2 [&>p]:py-1 [&>p]:rounded-2xl [&>p]:bg-[#e9f5fd] [&>p]:min-w-[100px] 
                        [&>p]:float-left [&>p]:me-2 [&>p]:font-bold [&>p]:mt-1
                        [&>p]:dark:bg-[#2a2a2c] [&>p]:dark:border-[#4dc1ff] [&>p]:dark:text-[#4dc1ff] [&>p]:dark:border-2">
                            <p>UA/UX дизайн</p>
                            <p>Продуктовая стратегия</p>
                            <p>Развитие проектов</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}