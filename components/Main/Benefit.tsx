import { RiBarChartGroupedLine,RiFlashlightLine,RiGroupLine,RiShieldCheckLine } from "@remixicon/react"
export default function Benefit(){
    return(
        <section className="flex w-full justify-between px-8 py-5 rounded-2xl 
        shadow-[0_0_10px_rgba(0,0,0,0.15)] bg-white mt-15">
            <div className="flex items-center">
                <div className="p-[20px] text-[#0f6ffd] rounded-full bg-[#dcefff] mr-4">
                    <RiBarChartGroupedLine size={35}/>
                </div>
                <div>
                    <h5 className="font-bold text-2xl">50+</h5>
                    <p className="text-[#414b5c]">реализованных <br/>проектов</p>
                </div>
            </div>
            <div className="w-[2px] bg-[#e1edfc]"></div>
            <div className="flex items-center">
                <div className="p-[20px] text-[#0f6ffd] rounded-full bg-[#dcefff] mr-4">
                    <RiFlashlightLine size={35}/>
                </div>
                <div>
                    <h5 className="font-bold text-2xl">от 2 недель</h5>
                    <p className="text-[#414b5c]">средний срок запуска</p>
                </div>
            </div>
            <div className="w-[2px] bg-[#e1edfc]"></div>
            <div className="flex items-center">
                <div className="p-[20px] text-[#0f6ffd] rounded-full bg-[#dcefff] mr-4">
                    <RiGroupLine size={35}/>
                </div>
                <div>
                    <h5 className="font-bold text-2xl">100%</h5>
                    <p className="text-[#414b5c]">индивидуальный <br/>подход</p>
                </div>
            </div>
            <div className="w-[2px] bg-[#e1edfc]"></div>
            <div className="flex items-center">
                <div className="p-[20px] text-[#0f6ffd] rounded-full bg-[#dcefff] mr-4">
                    <RiShieldCheckLine size={35}/>
                </div>
                <div>
                    <h5 className="font-bold text-2xl">Поддержка</h5>
                    <p className="text-[#414b5c]">после запуска</p>
                </div>
            </div>
        </section>
    )
}