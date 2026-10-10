import Link from "next/link"
import { RiArrowRightLine,RiComputerLine,RiSpaceShipLine,RiShoppingBasketLine,RiRecycleLine,RiPuzzleLine,RiSettings5Line } from "@remixicon/react"
export default function Services(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px]">
            <div className="grid grid-cols-6 items-center">
                <div className="col-span-5">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold">Наши услуги</p>
                    <h2 className="text-4xl font-bold mt-4">Создание сайтов под ключ</h2>
                    <p className="text-lg/8 mt-2">
                        Полный цикл - от идеи до роста вашего бизнеса. Берем на себя все этапы, чтобы вы получили
                        готовый инстумент для привлечения клиентов.
                    </p>
                </div>
                <div className="justify-self-end">
                    <Link href="" className="justify-self-center text-lg font-semibold flex 
                    items-center gap-2 px-7 py-4 rounded-full text-[#0073fe] border-2 border-[#9ec8fc]
                    hover:bg-[#0073fe] transition duration-200 transform w-fit
                    hover:border-[#0073fe] hover:text-white">Все услуги <RiArrowRightLine size={25}/>
                    </Link>
                </div>
            </div>
            <div className="grid grid-cols-6 gap-2">
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative">
                    <RiComputerLine size={50} className="text-[#0073fe]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Корпоративные сайты</h3>
                    <p className="text-[#3b4d65] text-sm min-h-[85px] mb-10">Создание сайтов для компаний любого масштаба</p>
                    <Link href="" className="flex mt-3 text-[#0073fe] font-semibold absolute bottom-6
                    hover:text-[#0755b4]">Подробнее <RiArrowRightLine size={25}/></Link>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative">
                    <RiSpaceShipLine size={50} className="text-[#0073fe]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Лендинги</h3>
                    <p className="text-[#3b4d65] text-sm min-h-[85px] mb-10">Продающие страницы для запуска продуктов и услуг</p>
                    <Link href="" className="flex mt-3 text-[#0073fe] font-semibold absolute bottom-6
                    hover:text-[#0755b4]">Подробнее <RiArrowRightLine size={25}/></Link>

                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative">
                    <RiShoppingBasketLine size={50} className="text-[#0073fe]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Интернет- магазины</h3>
                    <p className="text-[#3b4d65] text-sm min-h-[85px] mb-10">Сайт под ключ с оплатой, доставкой и управлением</p>
                    <Link href="" className="flex mt-3 text-[#0073fe] font-semibold absolute bottom-6
                    hover:text-[#0755b4]">Подробнее <RiArrowRightLine size={25}/></Link>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative">
                    <RiRecycleLine size={50} className="text-[#0073fe]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Редизайн сайтов</h3>
                    <p className="text-[#3b4d65] text-sm min-h-[85px] mb-10">Обновим дизайн и структуру, повысим конверсию</p>
                    <Link href="" className="flex mt-3 text-[#0073fe] font-semibold absolute bottom-6
                    hover:text-[#0755b4]">Подробнее <RiArrowRightLine size={25}/></Link>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative">
                    <RiPuzzleLine size={50} className="text-[#0073fe]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Интеграции</h3>
                    <p className="text-[#3b4d65] text-sm min-h-[85px] mb-10">CRM, платежные системы, сервисы и API</p>
                    <Link href="" className="flex mt-3 text-[#0073fe] font-semibold absolute bottom-6
                    hover:text-[#0755b4]">Подробнее <RiArrowRightLine size={25}/></Link>
                </div>
                <div className="flex flex-col space-y-2 bg-white px-5 py-7 rounded-3xl relative">
                    <RiSettings5Line size={50} className="text-[#0073fe]"/>
                    <h3 className="text-[18px] font-semibold mt-3 min-h-[50px]">Поддержка</h3>
                    <p className="text-[#3b4d65] text-sm min-h-[85px] mb-10">Техническая поддержка, обновления и развитие сайта</p>
                    <Link href="" className="flex mt-3 text-[#0073fe] font-semibold absolute bottom-6
                    hover:text-[#0755b4]">Подробнее <RiArrowRightLine size={25}/></Link>
                </div>
            </div>

        </section>
    )
}