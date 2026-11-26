import {Outfit} from "next/font/google"
const outfit = Outfit({subsets:['latin'],variable:'--font-sans'})
export default function LogoFooter(){
    return(
        <div className="text-[#000] dark:text-white flex flex-col w-full items-end">
            <span className={`text-4xl font-semibold ${outfit.className}`}>baraquda</span>
            <span className="uppercase text-[12px]/3 font-medium tracking-widest">• studio</span>
        </div>
    )
}