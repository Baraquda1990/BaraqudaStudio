import Logo from "./Logo"
import Menu from "./Menu"
import ButtonHeader from "./ButtonHeader"
import ThemeToggle from "../ThemeToggle"
export default function Header(){
    return(
        <>
            <header className="hidden md:grid min-h-[100px] grid-cols-5 lg:grid-cols-7 items-center max-w-[1920px] mx-auto w-full fixed bg-white/80 dark:bg-black/80 z-[49]">
                <div className="items-start lg:items-center ps-4 w-fit 2xl:ps-20"><Logo/></div>
                <div className="col-span-3 justify-self-center lg:col-span-4"><Menu/></div>
                <div className="justify-end lg:justify-self-center flex space-x-3 items-center lg:col-span-2"><ThemeToggle/><ButtonHeader/></div> 
            </header>
        </>
    )
}