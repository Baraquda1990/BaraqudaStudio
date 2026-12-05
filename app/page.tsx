import Benefit from "../components/Main/Benefit"
import Baner from "../components/Main/Baner"
import Services from "../components/Main/Services"
import Technologies from "@/components/Main/Technologies"
import Portfolio from "../components/Main/Portfolio"
import Order from "../components/Main/Order"
import Reveal from "../components/Animate/Reveal"
import Prices from "@/components/Main/Prices"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Разработка сайтов под ключ в Казахстане | baraquda studio",

  description:
    "baraquda studio — разработка сайтов под ключ для бизнеса. Создаем лендинги, корпоративные сайты, интернет-магазины, веб-приложения и системы автоматизации. Современный дизайн, надежные технологии и поддержка после запуска. Актобе, Казахстан.",

  keywords: [
    "baraquda studio",
    "разработка сайтов",
    "создание сайтов",
    "разработка сайтов под ключ",
    "заказать сайт",
    "создание сайтов для бизнеса",
    "веб-студия",
    "разработка сайтов Казахстан",
    "разработка сайтов Актобе",
    "создание лендингов",
    "разработка корпоративных сайтов",
    "создание интернет-магазинов",
    "разработка веб-приложений",
    "разработка мобильных приложений",
    "автоматизация бизнеса",
    "разработка Telegram ботов",
    "интеграция API",
    "редизайн сайтов",
    "техническая поддержка сайтов",
  ],

  openGraph: {
    title: "Разработка сайтов под ключ — baraquda studio",
    description:
      "Создаем современные сайты для развития бизнеса: лендинги, корпоративные сайты, интернет-магазины и сложные веб-проекты. От идеи до запуска и поддержки.",
    type: "website",
    siteName: "baraquda studio",
    locale: "ru_RU",
  },

  robots: {
    index: true,
    follow: true,
  },
}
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
