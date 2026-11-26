'use client'
import { Button } from "../ui/button"
import { useState } from "react"
import PortfolioCard from "../Main/PortfolioCard"
import { PortfolioCardProps } from "../Main/PortfolioCard"
import { motion, AnimatePresence } from "motion/react"
import i1 from "@/public/01.jpg"
import i2 from "@/public/02.jpg"
import i3 from "@/public/03.jpg"

type dynamicType="All"|"CorpSite"|"Lending"|"InterShop"|"Auto"|"App"

type dynamicDataType={
    key:number
    state:dynamicType
    name:React.ReactNode|string
}
const dynamicData:dynamicDataType[]=[
    {key:1,state:"All",name:"Все"},
    {key:2,state:"CorpSite",name:(<>Корпоративные <br className="sm:hidden"/>сайты</>)},
    {key:3,state:"Lending",name:"Лендинги"},
    {key:4,state:"InterShop",name:(<>Интернет-<br className="sm:hidden"/>магазины</>)},
    {key:5,state:"Auto",name:"Автоматизация"},
    {key:6,state:"App",name:"Приложения"}

]

type dynamicCardtype={
    key:number
    state:dynamicType
    portfolioCard:PortfolioCardProps
}
const dynamicCard:dynamicCardtype[]=[
    {key:1,state:"InterShop",portfolioCard:{
        imgSrc:i1.src,
        cardTitle:"Сайт детской одежды",
        cardDesc:"Сайт каталог",
        href:"https://altairkids.shop/"
    }},
    {key:2,state:"InterShop",portfolioCard:{
        imgSrc:i2.src,
        cardTitle:"Сайт аренды декора",
        cardDesc:"Интернет магазин",
        href:"http://85.29.147.68/"
    }},
    {key:3,state:"Lending",portfolioCard:{
        imgSrc:i3.src,
        cardTitle:"Сайт кредитного брокера",
        cardDesc:"Лендинг",
        href:"https://baraquda1990.github.io/finOnePage/"
    }},
]

export default function DynamicViewer(){
    const [dynamicState,setDynamicState]=useState<dynamicType>("All")
    return(
        <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 [&>button]:mt-2 space-x-2 [&>button]:px-8 [&>button]:py-6 [&>button]:rounded-4xl">
                {dynamicData.map((data)=>(
                    <Button key={data.key} size="xs" variant={(data.state==dynamicState)?"default":"outline"}
                    onClick={()=>{setDynamicState(data.state)}}>{data.name}</Button>
                ))}
            </div>
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 my-5 gap-4">
                <AnimatePresence mode="popLayout">
                {dynamicCard.filter((card)=>(dynamicState=="All"||card.state==dynamicState)).map((card)=>(
                    <motion.div
                            key={card.key}
                            layout
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{
                                duration: 0.3,
                                ease: "easeOut",
                            }}>
                            <PortfolioCard key={card.key} {...card.portfolioCard}/>
                    </motion.div>
                ))}
                </AnimatePresence>
            </motion.div>
        </div>
    )
}