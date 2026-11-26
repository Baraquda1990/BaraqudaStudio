import BanerPortfolio from "@/components/Portfolio/Baner"
import PortfolioComponent from "@/components/Portfolio/PortfolioComponent"
import Case from "@/components/Portfolio/Case"
import HowWeWorkPortfolio from "@/components/Portfolio/HowWeWork"
import Reviews from "@/components/Portfolio/Reviews"
import Order from "@/components/Main/Order"
export default function Page(){
    return(
        <main className="max-w-[1260px] mx-auto flex-1">
            <BanerPortfolio/>
            <PortfolioComponent/>
            <Case/>
            <HowWeWorkPortfolio/>
            <Reviews/>
            <Order/>
        </main>
    )
}