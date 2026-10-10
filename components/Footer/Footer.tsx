import LogoFooter from "./LogoFooter"
import MenuFooter from "./MenuFooter"
import Link from "next/link"
import { RiWhatsappFill,RiTelegramFill,RiMailFill,RiCopyrightLine } from "@remixicon/react"
export default function Footer(){
    return(
        <footer className="w-full min-h-[150px] bg-[#fafdfe]
        grid grid-cols-12 items-center px-20">
            <div className="col-span-2 space-y-2">
                <div className="w-fit">
                    <LogoFooter/>
                </div>
                <p className="text-sm text-[#3e4146]">Создание сайтов, которые<br/> развивают бизнес</p>
            </div>
            <div className="col-span-5">
                <MenuFooter/>
            </div>
            <div className="col-span-5 flex justify-end space-x-10">
                <div className="text-[#5c6c86] flex gap-2 [&>a:hover]:text-[#0073fe] 
                transition duration-200 transform items-center">
                    <Link href=""><RiWhatsappFill size={30}/></Link>
                    <Link href=""><RiTelegramFill size={30}/></Link>
                    <Link href=""><RiMailFill size={30}/></Link>
                </div>
                <div className="w-[2px] bg-[#d4ddea]"></div>
                <div className="text-sm text-[#3e4146] flex flex-col">
                    <p className="flex items-center gap-1"><RiCopyrightLine size={19}/> 2024 baraquda studio</p>
                    <p>Все права защищены</p>
                </div>
            </div>
            
        </footer>
    )
}