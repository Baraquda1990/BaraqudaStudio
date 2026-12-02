import BanerContacts from "@/components/Contacts/Baner"
import OurContactDetails from "@/components/Contacts/OurContactDetails"
import SubmitRequest from "@/components/Contacts/SubmitRequest"
import HowWeCanHelp from "@/components/Contacts/HowWeCanHelp"
import WhyChooseUs from "@/components/Contacts/WhyChooseUs"
import FrequentlyAskedQuestions from "@/components/Contacts/FrequentlyAskedQuestions"
import Order from "@/components/Main/Order"
import Reveal from "@/components/Reveal"
export default function Page(){
    return(
        <main className="max-w-[1260px] mx-auto flex-1 pt-[100px]">
            <BanerContacts/>
            <OurContactDetails/>
            <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mx-3">
                <div className="lg:col-span-7">
                    <SubmitRequest/>
                </div>
                <div className="lg:col-span-5">
                    <HowWeCanHelp/>
                </div>
            </div>
            </Reveal>
            <WhyChooseUs/>
            <Reveal>
                <FrequentlyAskedQuestions/>
            </Reveal>
            <Reveal>
                <Order/>
            </Reveal>
        </main>
    )
}