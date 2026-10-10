import Benefit from "../components/Main/Benefit"
import Baner from "../components/Main/Baner"
import Services from "../components/Main/Services"
import Portfolio from "../components/Main/Portfolio"
import Order from "../components/Main/Order"
export default function Page() {
  return (
    <main className="max-w-[1260px] mx-auto flex-1">
      <Baner/>
      <Benefit/>
      <Services/>
      <Portfolio/>
      <Order/>
    </main>
  )
}
