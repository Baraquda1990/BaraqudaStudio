import Link from "next/link"
import { RiArrowRightLine,RiBarChartFill,RiUserLine,RiSettings5Line,RiShoppingCartLine,RiFlashlightLine,
    RiGroupLine,RiTimeLine } from "@remixicon/react"
import Case01 from "@/public/Case01.jpg"
import Case02 from "@/public/Case02.jpg"
import Case03 from "@/public/Case03.jpg"
import { CaseItem } from "./CaseItem"
import { CaseItemProps } from "./CaseItem"

const Cases:CaseItemProps[]=[
    {
        imgSrc:Case01.src,
        preTitle:"Корпоративный сайт",
        title:"Строительная компания",
        desc:"Обновивли имидж, увеличили количество заявок и повысили доверие к бренду.",
        footer:[
            {
            icon:RiBarChartFill,
            name:"+180%",
            desc:"рост заявок"
            },
                        {
            icon:RiUserLine,
            name:"в 3 раза",
            desc:"больше клиентов"
            },
                        {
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
            icon:RiShoppingCartLine,
            name:"+220%",
            desc:"рост продаж"
            },
                        {
            icon:RiFlashlightLine,
            name:"-40%",
            desc:"снижение отказов"
            },
                        {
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
            icon:RiBarChartFill,
            name:"+150%",
            desc:(<>эффек-<br/>тивность</>)
            },
                        {
            icon:RiTimeLine,
            name:"-60%",
            desc:"времени на рутину"
            },
                        {
            icon:RiGroupLine,
            name:"500+",
            desc:(<>активных пользова-<br/>телей</>)
            }
        ]
    },
]
export default function Case(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <div className="grid grid-cols-1 xl:grid-cols-6 items-center">
                <div className="xl:col-span-4">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">Избранные кейсы</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Подробные кейсы с результатами</h2>
                </div>
                <div className="justify-self-end xl:col-span-2">
                    <Link href="" className="justify-self-center text-lg font-semibold flex text-sm xl:text-lg px-5 py-3 md:px-7 md:py-4 mt-3
                    items-center gap-2 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                    hover:bg-[#0073fe] transition duration-200 transform w-fit
                    hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white dark:bg-[#2a2a2c] dark:hover:bg-[#0073fe]">Все кейсы <RiArrowRightLine size={25}/>
                    </Link>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 my-5 gap-3">
                {Cases.map((item,index)=>(
                    <CaseItem key={index} {...item}/>
                ))}
            </div>
        </section>
    )
}