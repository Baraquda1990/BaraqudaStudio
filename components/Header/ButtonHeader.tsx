import Link from "next/link"
import { RiArrowRightLine } from "@remixicon/react"
export default function ButtonHeader(){
    return(
        <Link href="" className="justify-self-center text-lg font-semibold flex 
        items-center gap-2 px-7 py-4 bg-[#0073fe] rounded-4xl text-white
        hover:bg-[#02a8fe] transition duration-200 transform">Оставить заявку <RiArrowRightLine size={25}/></Link>
    )
}