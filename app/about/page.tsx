import BanerAbout from "@/components/About/Baner"
import WhoWeAre from "@/components/About/WhoWeAre"
import OurApproach from "@/components/About/OurApproach"
import Rezult from "@/components/About/Result"
import ChooseUs from "@/components/About/ChooseUs"
import OurTeam from "@/components/About/OurTeam"
import Competence from "@/components/About/Competence"
import HowWeWorkAbout from "@/components/About/HowWeWork"
import Order from "@/components/Main/Order"
import Reveal from "@/components/Reveal"
export default function Page(){
    return(
        <main className="max-w-[1260px] mx-auto flex-1 pt-[100px]">
            <BanerAbout/>
            <WhoWeAre/>
            <OurApproach/>
            <Rezult/>
            <ChooseUs/>
            <Reveal>
                <OurTeam/>
            </Reveal>
            <Reveal>
                <Competence/>
            </Reveal>
            <HowWeWorkAbout/>
            <Reveal>
                <Order/>
            </Reveal>
        </main>
    )
}