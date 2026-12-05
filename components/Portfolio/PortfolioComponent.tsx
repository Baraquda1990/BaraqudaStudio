import Link from "next/link"
import { RiArrowRightLine } from "@remixicon/react"
import DynamicViewer from "./DynamicViewer"
import Typewriter from "../Animate/Typewriter"
import { Button } from "../ui/button"
import SubmitRequest from "@/components/Modal/SubmitRequest"
import ProjectsModal from "../Main/ProjectsModal"
export default function PortfolioComponent(){
    return(
        <section className="flex flex-col my-5 space-y-4 mt-[50px] mx-3">
            <div className="grid grid-cols-1 xl:grid-cols-8 items-center">
                <div className="xl:col-span-6">
                    <p className="uppercase tracking-wider text-[#1171f1] font-semibold dark:text-[#4dc1ff] text-sm lg:text-lg">
                        <Typewriter text="Наши проекты"/>
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">Реальные проекты для реального бизнеса</h2>
                    <p className="lg:text-lg/8 mt-2 dark:text-gray-300">
                        Сайты, сервисы и приложения, которые решают задачи бизнеса 
                        и приносят измеряемые результаты.
                    </p>
                </div>
                <div className="justify-self-end xl:col-span-2">
                    <ProjectsModal/>
                </div>
            </div>
            <DynamicViewer/>
        </section>
    )
}