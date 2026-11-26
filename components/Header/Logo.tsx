import {Outfit} from "next/font/google"
const outfit = Outfit({subsets:['latin'],variable:'--font-sans'})
export default function Logo(){
    return(
        <div className="text-[#000] dark:text-[#fff] flex flex-col w-full items-end w-fit">
            <span className={`text-4xl xl:text-5xl font-semibold ${outfit.className}`}>baraquda</span>
            <span className="uppercase text-[12px]/3 xl:text-[15px]/3 font-medium tracking-widest">• studio</span>
        </div>
    )
}