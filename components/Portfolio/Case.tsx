import Link from "next/link"
import { RiArrowRightLine,RiBarChartFill,RiUserLine,RiSettings5Line,RiShoppingCartLine,RiFlashlightLine,
    RiGroupLine,RiTimeLine } from "@remixicon/react"
import Case01 from "@/public/Case01.jpg"
import Case02 from "@/public/Case02.jpg"
import Case03 from "@/public/Case03.jpg"
import { CaseItem } from "./CaseItem"
import { CaseItemProps } from "./CaseItem"
import AnimatedCounter from "../Animate/AnimatedCounter"
import Typewriter from "../Animate/Typewriter"
const Cases:CaseItemProps[]=[
    {
        imgSrc:Case01.src,
        preTitle:"Корпоративный сайт",
        title:"Строительная компания",
        desc:"Обновивли имидж, увеличили количество заявок и повысили доверие к бренду.",
        footer:[
            {
            key:1,
            icon:RiBarChartFill,
            name:(<AnimatedCounter value={180} prefix="+" suffix="%" duration={1.5}/>),
            desc:"рост заявок"
            },
            {
            key:2,
            icon:RiUserLine,
            name:(<AnimatedCounter value={3} prefix="в " suffix=" раза" duration={1.5}/>),
            desc:"больше клиентов"
            },
            {
            key:3,
            icon:RiSettings5Line,
            name:"Удобное",
            desc:(<>управ-<br/>ление</>)
            }
        ]
    },
    {
        imgSrc:Case02.src,
        preTitle:"Интернет магазин",
        title:"Мебель и предметы интерьера",
        desc:"Разработали современный интернет-магазин с удобной навигацией и оплатой.",
        footer:[
            {
            key:4,
            icon:RiShoppingCartLine,
            name:(<AnimatedCounter value={220} prefix="+" suffix="%" duration={1.5}/>),
            desc:"рост продаж"
            },
            {
            key:5,
            icon:RiFlashlightLine,
            name:(<AnimatedCounter value={40} prefix="-" suffix="%" duration={1.5}/>),
            desc:"снижение отказов"
            },
            {
            key:6,
            icon:RiGroupLine,
            name:"Удобная",
            desc:(<>админ-<br/>панель</>)
            }
        ]
    },
    {
        imgSrc:Case03.src,
        preTitle:"SaaS-платформа",
        title:"CRM для отдела продаж",
        desc:"Создали удобный сервис для автоматизации работы отдела продаж.",
        footer:[
            {
            key:7,
            icon:RiBarChartFill,
            name:(<AnimatedCounter value={150} prefix="+" suffix="%" duration={1.5}/>),
            desc:(<>эффек-<br/>тивность</>)
            },
            {
            key:8,
            icon:RiTimeLine,
            name:(<AnimatedCounter value={60} prefix="-" suffix="%" duration={1.5}/>),
            desc:"времени на рутину"
            },
            {
            key:9,
            icon:RiGroupLine,
            name:(<AnimatedCounter value={500} suffix="+" duration={1.5}/>),
            desc:(<>активных пользова-<br/>телей</>)
            }
        ]
    },
]
export default function Case(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <div>
                <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                    <Typewriter text="Избранные кейсы"/>
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Подробные кейсы с результатами</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 my-5 gap-3">
                {Cases.map((item,index)=>(
                    <CaseItem key={index} {...item}/>
                ))}
            </div>
        </section>
    )
}