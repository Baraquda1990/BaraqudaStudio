'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"
export default function Menu(){
    const pathname=usePathname()
    return(
    <nav>
        <ul className="ms-15 flex text-lg font-medium
    [&>li]:mx-5 [&>li:hover]:text-[#4ca2fd] [&>li>a]:block
    [&>li>a]:pb-2 pt-2 [&>li>a:hover]:font-bold
    [&>li>a]:transition [&>li>a]:duration-200 [&>li>a]:transform">
            <li>
                <Link className={`${pathname==="/"?'text-[#007afc] font-bold border-[#4ca2fd] border-b-4':''}`} href="/">Главная</Link>
            </li>
            <li>
                <Link className={`${pathname==="/services"?'text-[#007afc] font-bold border-[#4ca2fd] border-b-4':''}`} href="/services">Услуги</Link>
            </li>
            <li>
                <Link href="">Портфолио</Link>
            </li>
            <li>
                <Link href="">О нас</Link>
            </li>
            <li>
                <Link href="">Контакты</Link>
            </li>
        </ul>
    </nav>
    )
}