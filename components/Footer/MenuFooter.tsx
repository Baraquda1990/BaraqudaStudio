import Link from "next/link"
export default function MenuFooter(){
    return(
    <nav>
        <ul className="hidden xl:flex
    ms-15 text-md font-medium [&>li]:text-[#545e7a] dark:[&>li]:text-white dark:[&>li:hover]:text-[#4dc1ff] dark:[&>li:active]:text-[#4dc1ff] dark:[&>li>a:hover]:border-[#4dc1ff]
    [&>li]:mx-1 2xl:[&>li]:mx-4 [&>li:hover]:text-[#4ca2fd] [&>li:active]:text-[#4ca2fd] [&>li>a]:block
    [&>li>a]:pb-3 [&>li>a:hover]:pb-2 [&>li>a:hover]:border-b-4
    [&>li>a:hover]:border-[#4ca2fd] pt-2 [&>li>a:hover]:font-bold
    [&>li>a]:transition [&>li>a]:duration-200 [&>li>a]:transform">
            <li>
                <Link href="/">Главная</Link>
            </li>
            <li>
                <Link href="/services">Услуги</Link>
            </li>
            <li>
                <Link href="/portfolio">Портфолио</Link>
            </li>
            <li>
                <Link href="/about">О нас</Link>
            </li>
            <li>
                <Link href="/contacts">Контакты</Link>
            </li>
        </ul>
    </nav>
    )
}