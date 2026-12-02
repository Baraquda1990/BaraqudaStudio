import {Card,CardDescription,CardFooter,CardHeader,CardTitle,} from "@/components/ui/card"
export type footerPlus={
    key:number
    icon:React.ElementType
    name:string|React.ReactNode
    desc:string|React.ReactNode
}
export type CaseItemProps={
    imgSrc:string
    preTitle:string
    title:string
    desc:string
    footer:footerPlus[]
}
export function CaseItem(props:CaseItemProps) {
  return (
    <Card className="relative mx-auto w-full pt-0">
      <img src={props.imgSrc} alt={props.preTitle} className="relative z-20 aspect-video w-full object-cover"/>
      <CardHeader>
        <CardTitle>
            <p className="text-[#6b6b6d] dark:text-gray-300">{props.preTitle}</p>
            <h3 className="text-xl font-bold">{props.title}</h3>
        </CardTitle>
        <CardDescription className="dark:text-gray-300">{props.desc}</CardDescription>
      </CardHeader>
      <CardFooter className="grid grid-cols-3 px-3 gap-2 items-start">
        {props.footer.map((item,index)=>{
            const Icon=item.icon
            return(
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-0 justify-items-center" key={item.key}>
                    <Icon className="text-[#0073fe] p-2 border rounded-xl min-w-[38px] min-h-[38px] dark:bg-[#2a2a2c] dark:border-[#4dc1ff] dark:text-[#4dc1ff]"/>
                    <div>
                        <p className="text-[14px] font-bold text-center xl:text-start">{item.name}</p>
                        <p className="text-[13px] text-[#6b6b6d] dark:text-gray-300 text-center xl:text-start">{item.desc}</p>
                    </div>
                </div>
        )})}
      </CardFooter>
    </Card>
  )
}
