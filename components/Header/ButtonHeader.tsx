import SubmitRequest from "@/components/Modal/SubmitRequest"
import { RiArrowRightLine } from "@remixicon/react"
import { Button } from "@/components/ui/button"
export default function ButtonHeader(){
    const buttonTrigger=(<Button className="hidden lg:flex text-sm xl:text-lg font-semibold cursor-pointer
        items-center gap-2 px-7 py-7 bg-[#0073fe] rounded-4xl text-white
        hover:bg-[#02a8fe] active:bg-[#02a8fe] transition duration-200 transform">
          Оставить заявку <RiArrowRightLine size={25}/>
        </Button>)
    return(
        <SubmitRequest buttonTrigger={buttonTrigger} projectDescription="Здравствуйте, я хочу обсудить проект ..."/>
    )
}