'use client'
import Link from "next/link"
import { RiArrowRightLine } from "@remixicon/react"
import { Card,CardAction,CardDescription,CardHeader,CardTitle} from "@/components/ui/card"
export type PortfolioCardProps={
    imgSrc:string
    cardTitle:string
    cardDesc:string
    href:string
}
export default function PortfolioCard({imgSrc,cardTitle,cardDesc,href}:PortfolioCardProps) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 min-h-[280px]">
      <div className="absolute inset-0 z-30 aspect-video" />
      <img
        src={imgSrc}
        alt="Event cover"
        className="relative z-20 aspect-video w-full object-cover"
      />
      <CardHeader>
        <CardAction>
            <Link href={href} className="justify-self-center text-lg font-semibold flex 
                items-center gap-2 p-3 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit
                hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white"
                target="_blank" rel="noopener noreferrer"><RiArrowRightLine size={25}/>
            </Link>
        </CardAction>
        <CardTitle className="font-normal">{cardTitle}</CardTitle>
        <CardDescription>{cardDesc}</CardDescription>
      </CardHeader>
    </Card>
  )
}
