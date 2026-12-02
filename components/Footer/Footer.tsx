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
                <div className="text-[#5c6c86] dark:text-white flex gap-2 [&>a:hover]:text-[#4dc1ff] [&>a:active]:text-[#4dc1ff]
                [&>a]:transition [&>a]:duration-200 transform items-center">
                    <Link href="https://wa.me/77751843819?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D1%8F%20%D1%85%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C%20%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%20..." target="_blank" rel="noopener noreferrer"><RiWhatsappFill size={30}/></Link>
                    <Link href="https://t.me/DanilSurov89?text=Здравствуйте!%20Хочу%20обсудить%20с%20вами%20проект." target="_blank" rel="noopener noreferrer"><RiTelegramFill size={30}/></Link>
                    <Link href="mailto:damir.gilmanov2015@yandex.ru?subject=Обсуждение%20проекта&body=Здравствуйте!%0A%0AХочу%20обсудить%20с%20вами%20проект.%20Буду%20рад%20обсудить%20детали."><RiMailFill size={30}/></Link>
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