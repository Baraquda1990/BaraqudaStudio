import BanerServices from "@/components/Services/Baner"
import ServicesServices from "@/components/Services/Services"
import Partner from "@/components/Services/Partner"
import HowWeWork from "@/components/Services/HowWeWork"
import Order from "@/components/Main/Order"
export default function Page(){
    return(
        <main className="max-w-[1260px] mx-auto flex-1">
            <BanerServices/>
            <ServicesServices/>
            <Partner/>
            <HowWeWork/>
            <Order/>
        </main>
    )
}