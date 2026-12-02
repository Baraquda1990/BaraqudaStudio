import Link from "next/link"
import { RiArrowRightLine,RiTelegram2Fill } from "@remixicon/react"
import Typewriter from "../Typewriter"
import { Button } from "../ui/button"
import SubmitRequest from "@/components/SubmitRequest"
export default function Order(){
    const btnTrgr=(<Button className="xl:text-lg font-semibold flex me-8 px-3 py-3 xl:px-7 xl:py-7 cursor-pointer
                    items-center gap-2  bg-[#0073fe] rounded-4xl text-white
                    hover:bg-[#02a8fe] active:bg-[#02a8fe] transition duration-200 transform">Оставить заявку <RiArrowRightLine size={25}/>
                    </Button>)
    return(
        <section className="flex flex-col my-2 space-y-4 mb-10
        rounded-xl border px-3 sm:px-10 py-8 bg-gradient-to-b from-[#e9f2f8] to-[#f5f7fa] dark:bg-none mx-3">

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center space-y-6">

                <div className="lg:col-span-6">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                        <Typewriter text="Давайте создадим вместе"/>
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold mt-2">Обсудим ваш проект?</h2>
                    <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                        Оставьте заявку, и мы свяжемся в вами в течении 1 часа.
                    </p>
                </div>

                <div className="justify-self-center sm:justify-self-end lg:col-span-6 flex flex-col sm:flex-row items-center gap-4">

                    <SubmitRequest buttonTrigger={btnTrgr} projectDescription="Здравствуйте, я хочу обсудить проект ..."/>

                    <div className="flex items-center space-x-3">
                    <Link href="https://t.me/DanilSurov89?text=Здравствуйте!%20Хочу%20обсудить%20с%20вами%20проект." className="text-lg font-semibold flex 
                        items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                        hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
                        hover:border-[#0073fe] hover:text-white w-fit dark:text-white dark:border-white"
                        target="_blank" rel="noopener noreferrer"><RiTelegram2Fill size={30}/>
                    </Link>
                    <p className="text-sm text-[#505e74] dark:text-white">Или напишите нам <br/> в Telegram</p>
                    </div>
                </div>

            </div>
        </section>
    )
}