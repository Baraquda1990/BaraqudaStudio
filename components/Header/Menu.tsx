'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"
export default function Menu(){
    const pathname=usePathname()
    return(
    <nav>
        <ul className="ms-2 lg:ms-15 flex xl:text-lg xl:text-md text-sm  font-medium
    [&>li]:mx-2 lg:[&>li]:mx-5 [&>li:hover]:text-[#4ca2fd] [&>li:active]:text-[#4ca2fd] dark:[&>li:hover]:text-[#4dc1ff] dark:[&>li:active]:text-[#4dc1ff] [&>li>a]:block
    [&>li>a]:pb-2 pt-2 [&>li>a:hover]:font-bold
    [&>li>a]:transition [&>li>a]:duration-200 [&>li>a]:transform">
            <li>
                <Link className={`${pathname==="/"?'text-[#007afc] dark:text-[#4dc1ff] dark:border-[#4dc1ff] font-bold border-[#4ca2fd] border-b-4 ':''}`} href="/">Главная</Link>
            </li>
            <li>
                <Link className={`${pathname==="/services"?'text-[#007afc] dark:text-[#4dc1ff] dark:border-[#4dc1ff] font-bold border-[#4ca2fd] border-b-4':''}`} href="/services">Услуги</Link>
            </li>
            <li>
                <Link className={`${pathname==="/portfolio"?'text-[#007afc] dark:text-[#4dc1ff] dark:border-[#4dc1ff] font-bold border-[#4ca2fd] border-b-4':''}`} href="/portfolio">Портфолио</Link>
            </li>
            <li>
                <Link className={`${pathname==="/about"?'text-[#007afc] dark:text-[#4dc1ff] dark:border-[#4dc1ff] font-bold border-[#4ca2fd] border-b-4':''}`} href="/about">О нас</Link>
            </li>
            <li>
                <Link className={`${pathname==="/contacts"?'text-[#007afc] dark:text-[#4dc1ff] dark:border-[#4dc1ff] font-bold border-[#4ca2fd] border-b-4':''}`} href="/contacts">Контакты</Link>
            </li>
        </ul>
    </nav>
    )
}