'use client'
import { Button } from "@/components/ui/button"
import { RiMenuFill } from "@remixicon/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Logo from "./Logo"
import { useState } from "react"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

export function DrawerHeader_() {
    const pathname=usePathname()
    const [open, setOpen] = useState(false);
  return (
    <Drawer swipeDirection="left" open={open} onOpenChange={setOpen}>
      <DrawerTrigger>
        <RiMenuFill/>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="justefy-self-start w-fit">
            <Logo/>
        </DrawerHeader>
    <nav className="mt-5">
        <ul className="ms-2 lg:ms-15 flex flex-col text-lg font-medium
    [&>li]:mx-2 lg:[&>li]:mx-5 [&>li:hover]:text-[#4ca2fd] [&>li:active]:text-[#4ca2fd] dark:[&>li:hover]:text-[#4dc1ff] dark:[&>li:active]:text-[#4dc1ff] [&>li>a]:block
    pt-2 [&>li>a:hover]:font-bold space-y-4
    [&>li>a]:transition [&>li>a]:duration-200 [&>li>a]:transform [&>li>a]:w-fit">
            <li>
                <Link className={`${pathname==="/"?'text-[#007afc] dark:text-[#4dc1ff] dark:border-[#4dc1ff] font-bold border-[#4ca2fd] border-b-4 ':''}`} href="/" onClick={()=>setOpen(false)}>Главная</Link>
            </li>
            <li>
                <Link className={`${pathname==="/services"?'text-[#007afc] dark:text-[#4dc1ff] dark:border-[#4dc1ff] font-bold border-[#4ca2fd] border-b-4':''}`} href="/services" onClick={()=>setOpen(false)}>Услуги</Link>
            </li>
            <li>
                <Link className={`${pathname==="/portfolio"?'text-[#007afc] dark:text-[#4dc1ff] dark:border-[#4dc1ff] font-bold border-[#4ca2fd] border-b-4':''}`} href="/portfolio" onClick={()=>setOpen(false)}>Портфолио</Link>
            </li>
            <li>
                <Link className={`${pathname==="/about"?'text-[#007afc] dark:text-[#4dc1ff] dark:border-[#4dc1ff] font-bold border-[#4ca2fd] border-b-4':''}`} href="/about" onClick={()=>setOpen(false)}>О нас</Link>
            </li>
            <li>
                <Link className={`${pathname==="/contacts"?'text-[#007afc] dark:text-[#4dc1ff] dark:border-[#4dc1ff] font-bold border-[#4ca2fd] border-b-4':''}`} href="/contacts" onClick={()=>setOpen(false)}>Контакты</Link>
            </li>
        </ul>
    </nav>
        <DrawerFooter>
          <DrawerClose render={<Button>Закрыть</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
