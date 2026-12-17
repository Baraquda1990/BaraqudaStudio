import BanerPortfolio from "@/components/Portfolio/Baner"
import PortfolioComponent from "@/components/Portfolio/PortfolioComponent"
import Case from "@/components/Portfolio/Case"
import HowWeWorkPortfolio from "@/components/Portfolio/HowWeWork"
import Reviews from "@/components/Portfolio/Reviews"
import Order from "@/components/Main/Order"
import Reveal from "@/components/Animate/Reveal"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Портфолио — Реализованные сайты, приложения и проекты | baraquda studio",

  description:
    "Портфолио baraquda studio: реальные проекты для бизнеса — корпоративные сайты, интернет-магазины, мобильные приложения, веб-сервисы, SaaS-платформы и автоматизация. Изучите наши работы и результаты.",

  keywords: [
    "baraquda studio",
    "портфолио веб-студии",
    "портфолио сайтов",
    "примеры разработанных сайтов",
    "разработка корпоративных сайтов",
    "создание интернет-магазинов",
    "разработка мобильных приложений",
    "разработка веб-приложений",
    "разработка SaaS платформ",
    "автоматизация бизнеса",
    "разработка Telegram ботов",
    "Python автоматизация",
    "кейсы веб-разработки",
    "успешные проекты",
    "цифровые решения для бизнеса",
  ],
  alternates: {
    canonical: `https://baraqudastudio.kz/portfolio`,
  },
  openGraph: {
    title: "Портфолио — baraquda studio",
    description:
      "Реализованные проекты baraquda studio: сайты, интернет-магазины, приложения, веб-сервисы и системы автоматизации. Реальные решения и измеримые результаты для бизнеса.",
    type: "website",
    siteName: "baraquda studio",
    locale: "ru_RU",
  },

  robots: {
    index: true,
    follow: true,
  },
}
export default function Page(){
    return(
        <main className="max-w-[1260px] mx-auto flex-1 pt-[100px]">
            <BanerPortfolio/>
            <Reveal>
                <PortfolioComponent/>
            </Reveal>
            <Reveal>
                <Case/>
            </Reveal>
            <HowWeWorkPortfolio/>
            <Reviews/>
            <Reveal>
                <Order/>
            </Reveal>
        </main>
    )
}