import Link from "next/link"
export default function MenuFooter(){
    return(
    <nav>
        <ul className="ms-15 flex text-md font-medium [&>li]:text-[#545e7a]
    [&>li]:mx-5 [&>li:hover]:text-[#4ca2fd] [&>li>a]:block
    [&>li>a]:pb-3 [&>li>a:hover]:pb-2 [&>li>a:hover]:border-b-4
    [&>li>a:hover]:border-[#4ca2fd] pt-2 [&>li>a:hover]:font-bold
    [&>li>a]:transition [&>li>a]:duration-200 [&>li>a]:transform">
            <li>
                <Link href="">Главная</Link>
            </li>
            <li>
                <Link href="">Услуги</Link>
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