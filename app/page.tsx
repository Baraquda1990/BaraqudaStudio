import Benefit from "../components/Main/Benefit"
import Baner from "../components/Main/Baner"
import Services from "../components/Main/Services"
import Technologies from "@/components/Main/Technologies"
import Portfolio from "../components/Main/Portfolio"
import Order from "../components/Main/Order"
import Reveal from "../components/Reveal"
import Prices from "@/components/Main/Prices"
export default function Page() {
  return (
    <main className="max-w-[1260px] mx-auto flex-1 pt-[100px]">
      <Baner/>
      <Reveal>
        <Benefit/>
      </Reveal>
      <Services/>
      <Technologies/>
      <Portfolio/>
      <Prices/>
      <Reveal>
        <Order/>
      </Reveal>
    </main>
  )
}
