import Logo from "./Logo"
import Menu from "./Menu"
import ButtonHeader from "./ButtonHeader"
import ThemeToggle from "../ThemeToggle"
import { DrawerHeader_ } from "./DrawerHeader"
export default function HeaderMobile(){
    return(
        <>
            <header className="md:hidden grid min-h-[100px] grid-cols-[auto_1fr_auto] items-center justify-items-start mx-5">
                <div className=""><DrawerHeader_/></div>
                <div className="ps-4"><Logo/></div>
                <div className="justefy-self-end"><ThemeToggle/><ButtonHeader/></div> 
            </header>
        </>
    )
}