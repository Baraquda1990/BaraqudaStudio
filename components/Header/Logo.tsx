import {Outfit} from "next/font/google"
const outfit = Outfit({subsets:['latin'],variable:'--font-sans'})
export default function Logo(){
    return(
        <div className="text-[#000] flex flex-col w-full items-end">
            <span className={`text-5xl font-semibold ${outfit.className}`}>baraquda</span>
            <span className="uppercase text-[15px]/3 font-medium tracking-widest">• studio</span>
        </div>
    )
}