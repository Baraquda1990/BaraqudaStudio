import Link from "next/link"
import { RiArrowRightLine,RiTelegram2Fill } from "@remixicon/react"
export default function Order(){
    return(
        <section className="flex flex-col my-2 space-y-4 mb-10
        rounded-xl border-1 px-10 py-8 bg-gradient-to-b from-[#e9f2f8] to-[#f5f7fa]">

            <div className="grid grid-cols-12 items-center">

                <div className="col-span-6">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold">Давайте создадим вместе</p>
                    <h2 className="text-3xl font-bold mt-2">Обсудим вам проект?</h2>
                    <p className="text-lg/8 mt-2">
                        Оставьте заявку, и мы свяжемся в вами в течении 1 часа.
                    </p>
                </div>

                <div className="justify-self-end col-span-6 flex items-center gap-4">
                    <Link href="" className="text-lg font-semibold flex me-8
                    items-center gap-2 px-7 py-4 bg-[#0073fe] rounded-4xl text-white
                    hover:bg-[#02a8fe] transition duration-200 transform">Оставить заявку <RiArrowRightLine size={25}/>
                    </Link>

                    <Link href="" className="text-lg font-semibold flex 
                        items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                        hover:bg-[#0073fe] transition duration-200 transform w-fit
                        hover:border-[#0073fe] hover:text-white w-fit"
                        target="_blank" rel="noopener noreferrer"><RiTelegram2Fill size={30}/>
                    </Link>
                    <p className="text-sm text-[#505e74]">Или напишите нам <br/> в Telegram</p>
                </div>

            </div>
        </section>
    )
}