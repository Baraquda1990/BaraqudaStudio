import LogoFooter from "./LogoFooter"
import MenuFooter from "./MenuFooter"
import Link from "next/link"
import { RiWhatsappFill,RiTelegramFill,RiMailFill,RiCopyrightLine } from "@remixicon/react"
export default function Footer(){
    return(
        <footer className="w-full min-h-[150px] bg-[#fafdfe] dark:bg-[#2a2a2c]
        grid grid-cols-1 sm:grid-cols-12 items-center px-20 max-w-[1920px] mx-auto">
            <div className="sm:col-span-2 space-y-2 justify-self-center sm:justify-self-start">
                <div className="w-fit">
                    <LogoFooter/>
                </div>
                <p className="text-sm text-[#3e4146] dark:text-gray-300 hidden lg:block">Создание сайтов, которые<br className="hidden xl:block"/> развивают бизнес</p>
            </div>
            <div className="sm:col-span-5">
                <MenuFooter/>
            </div>
            <div className="sm:col-span-5 flex justify-center sm:justify-end sm:space-x-10">
                <div className="text-[#5c6c86] dark:text-white flex gap-2 [&>a:hover]:text-[#4dc1ff]
                [&>a]:transition [&>a]:duration-200 transform items-center">
                    <Link href=""><RiWhatsappFill size={30}/></Link>
                    <Link href=""><RiTelegramFill size={30}/></Link>
                    <Link href=""><RiMailFill size={30}/></Link>
                </div>
                <div className="w-[2px] bg-[#d4ddea] hidden lg:block"></div>
                <div className="text-sm text-[#3e4146] dark:text-gray-300 flex flex-col hidden lg:block">
                    <p className="flex items-center gap-1"><RiCopyrightLine size={19}/> 2024 baraquda studio</p>
                    <p>Все права защищены</p>
                </div>
            </div>
            
        </footer>
    )
}