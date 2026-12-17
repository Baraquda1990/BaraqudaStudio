import BanerAbout from "@/components/About/Baner"
import WhoWeAre from "@/components/About/WhoWeAre"
import OurApproach from "@/components/About/OurApproach"
import Rezult from "@/components/About/Result"
import ChooseUs from "@/components/About/ChooseUs"
import OurTeam from "@/components/About/OurTeam"
import Competence from "@/components/About/Competence"
import HowWeWorkAbout from "@/components/About/HowWeWork"
import Order from "@/components/Main/Order"
import Reveal from "@/components/Animate/Reveal"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "О нас — Команда baraquda studio | Разработка и автоматизация бизнеса",

  description:
    "baraquda studio — команда специалистов с опытом более 7 лет в веб-разработке, дизайне и автоматизации бизнеса. Создаем современные сайты, приложения и цифровые решения, помогаем компаниям расти и оптимизировать бизнес-процессы.",

  keywords: [
    "baraquda studio",
    "о нас baraquda studio",
    "веб-студия",
    "команда веб-разработчиков",
    "разработка цифровых решений",
    "создание сайтов для бизнеса",
    "веб-разработка",
    "автоматизация бизнеса",
    "разработка приложений",
    "UI UX дизайн",
    "IT-команда",
    "разработка веб-приложений",
    "цифровизация бизнеса",
    "комплексная разработка",
    "техническая поддержка",
    "IT решения для бизнеса",
  ],
  alternates: {
    canonical: `https://baraqudastudio.kz/about`,
  },

  openGraph: {
    title: "О нас — baraquda studio",
    description:
      "Познакомьтесь с baraquda studio — командой разработчиков, дизайнеров и специалистов по автоматизации. Более 7 лет опыта, 50+ реализованных проектов и индивидуальный подход к каждому бизнесу.",
    type: "website",
    siteName: "baraquda studio",
    locale: "ru_RU",
  },

  robots: {
    index: true,
    follow: true,
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://baraqudastudio.kz/about#aboutpage",
  name: "О нас — baraquda studio",
  description:
    "Познакомьтесь с baraquda studio — командой специалистов по веб-разработке, дизайну и автоматизации бизнеса. Более 7 лет опыта и 50+ реализованных проектов.",
  url: "https://baraqudastudio.kz/about",
  mainEntity: {
    "@type": "Organization",
    "@id": "https://baraqudastudio.kz/#organization",
    name: "baraquda studio",
    description:
      "Команда, создающая цифровые решения для развития бизнеса.",
    foundingDate: undefined,
    knowsAbout: [
      "Веб-разработка",
      "UI/UX дизайн",
      "Автоматизация бизнеса",
      "Разработка мобильных приложений",
      "Разработка программного обеспечения",
      "Интеграция API",
    ],
  },
}

export default function Page(){
    return(<>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      
        <main className="max-w-[1260px] mx-auto flex-1 pt-[100px]">
            <BanerAbout/>
            <WhoWeAre/>
            <OurApproach/>
            <Rezult/>
            <ChooseUs/>
            <Reveal>
                <OurTeam/>
            </Reveal>
            <Reveal>
                <Competence/>
            </Reveal>
            <HowWeWorkAbout/>
            <Reveal>
                <Order/>
            </Reveal>
        </main>
    </>)
}