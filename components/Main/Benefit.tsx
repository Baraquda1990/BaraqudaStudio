import { RiBarChartGroupedLine,RiFlashlightLine,RiGroupLine,RiShieldCheckLine} from "@remixicon/react"
import AnimatedCounter from "../Animate/AnimatedCounter"
export default function Benefit(){
    return(
        <div className="mx-2 md:mx-8">
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2 w-full justify-between px-8 py-5 rounded-2xl 
        shadow-[0_0_10px_rgba(0,0,0,0.15)] bg-white dark:bg-[#2a2a2c] dark:border-2 mt-15">

            <div className="flex items-center md:border-r-[2px] md:border-[#e1edfc] pe-2">
                <div className="p-[13px] lg:p-[20px] text-[#0f6ffd] dark:border-2 dark:border-[#0f6ffd] dark:bg-transparent dark:text-white rounded-full bg-[#dcefff] mr-4">
                    <RiBarChartGroupedLine size={35}/>
                </div>
                <div>
                    <h5 className="font-bold text-xl"><AnimatedCounter value={50} suffix="+" duration={1.5}/></h5>
                    <p className="text-[#414b5c] dark:text-gray-300 md:text-md">реализованных <br className="hidden md:block"/>проектов</p>
                </div>
            </div>
            <div className="flex items-center xl:border-r-[2px] xl:border-[#e1edfc] pe-2">
                <div className="p-[13px] lg:p-[20px] text-[#0f6ffd] dark:border-2 dark:border-[#0f6ffd] dark:bg-transparent dark:text-white rounded-full bg-[#dcefff] mr-4">
                    <RiFlashlightLine size={35}/>
                </div>
                <div>
                    <h5 className="font-bold text-xl">от 2 недель</h5>
                    <p className="text-[#414b5c] dark:text-gray-300">средний срок запуска</p>
                </div>
            </div>
            <div className="flex items-center md:border-r-[2px] md:border-[#e1edfc] pe-2">
                <div className="p-[13px] lg:p-[20px] text-[#0f6ffd] dark:border-2 dark:border-[#0f6ffd] dark:bg-transparent dark:text-white rounded-full bg-[#dcefff] mr-4">
                    <RiGroupLine size={35}/>
                </div>
                <div>
                    <h5 className="font-bold text-xl"><AnimatedCounter value={100} suffix="%" duration={1.5}/></h5>
                    <p className="text-[#414b5c] dark:text-gray-300">индивидуальный <br className="hidden md:block"/>подход</p>
                </div>
            </div>
            <div className="flex items-center">
                <div className="p-[13px] lg:p-[20px] text-[#0f6ffd] dark:border-2 dark:border-[#0f6ffd] dark:bg-transparent dark:text-white rounded-full bg-[#dcefff] mr-4">
                    <RiShieldCheckLine size={35}/>
                </div>
                <div>
                    <h5 className="font-bold text-xl">Поддержка</h5>
                    <p className="text-[#414b5c] dark:text-gray-300">после запуска</p>
                </div>
            </div>

        </section>
        </div>
    )
}