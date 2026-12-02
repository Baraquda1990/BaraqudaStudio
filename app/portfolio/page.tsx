import BanerPortfolio from "@/components/Portfolio/Baner"
import PortfolioComponent from "@/components/Portfolio/PortfolioComponent"
import Case from "@/components/Portfolio/Case"
import HowWeWorkPortfolio from "@/components/Portfolio/HowWeWork"
import Reviews from "@/components/Portfolio/Reviews"
import Order from "@/components/Main/Order"
import Reveal from "@/components/Reveal"
export default function Page(){
    return(
        <main className="max-w-[1260px] mx-auto flex-1 pt-[100px]">
            <BanerPortfolio/>
            <Reveal>
                <PortfolioComponent/>
            </Reveal>
            <Reveal>
                <Case/>
            </Reveal>
            <HowWeWorkPortfolio/>
            <Reviews/>
            <Reveal>
                <Order/>
            </Reveal>
        </main>
    )
}