import Logo from "./Logo"
import Menu from "./Menu"
import ButtonHeader from "./ButtonHeader"
export default function Header(){
    return(
        <>
            <header className="grid min-h-[100px] grid-cols-4 items-center">
                <Logo/>
                <div className="col-span-2"><Menu/></div>
                <ButtonHeader/>
            </header>
        </>
    )
}