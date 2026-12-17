import BanerServices from "@/components/Services/Baner"
import ServicesServices from "@/components/Services/Services"
import Partner from "@/components/Services/Partner"
import HowWeWork from "@/components/Services/HowWeWork"
import Order from "@/components/Main/Order"
import Reveal from "@/components/Animate/Reveal"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Услуги веб-студии — Сайты, приложения и автоматизация | baraquda studio",

  description:
    "baraquda studio предлагает разработку корпоративных сайтов, лендингов, интернет-магазинов, мобильных и десктопных приложений. Создаем Telegram-ботов, CRM-системы, автоматизацию бизнеса, интеграции и обеспечиваем техническую поддержку.",

  keywords: [
    "baraquda studio",
    "разработка сайтов",
    "создание сайтов",
    "разработка корпоративных сайтов",
    "разработка лендингов",
    "создание интернет-магазинов",
    "редизайн сайтов",
    "разработка веб-приложений",
    "разработка мобильных приложений",
    "разработка Android приложений",
    "разработка iOS приложений",
    "разработка Windows приложений",
    "разработка Linux приложений",
    "автоматизация бизнеса",
    "автоматизация бизнес-процессов",
    "разработка Telegram ботов",
    "разработка ботов",
    "внедрение CRM",
    "интеграция API",
    "парсинг данных",
    "администрирование серверов",
    "техническая поддержка сайтов",
  ],
  alternates: {
    canonical: `https://baraqudastudio.kz/services`,
  },
  openGraph: {
    title: "Услуги — baraquda studio",
    description:
      "Разрабатываем сайты, мобильные приложения, Telegram-ботов и системы автоматизации. Комплексные цифровые решения для развития вашего бизнеса — от идеи до запуска и поддержки.",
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
  "@type": "Service",
  "@id": "https://baraqudastudio.kz/services#service",
  name: "Услуги baraquda studio",
  description:
    "Разработка корпоративных сайтов, лендингов, интернет-магазинов, мобильных приложений, Telegram-ботов и автоматизация бизнес-процессов.",
  url: "https://baraqudastudio.kz/services",
  provider: {
    "@type": "Organization",
    "@id": "https://baraqudastudio.kz/#organization",
    name: "baraquda studio",
  },
  areaServed: {
    "@type": "Country",
    name: "Казахстан",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Услуги разработки",
    itemListElement: [
      "Разработка корпоративных сайтов",
      "Разработка лендингов",
      "Создание интернет-магазинов",
      "Редизайн сайтов",
      "Интеграции CRM и API",
      "Техническая поддержка",
      "Парсинг данных",
      "Разработка Telegram-ботов",
      "Автоматизация бизнеса",
      "Разработка CRM-систем",
      "Разработка приложений Android и iOS",
      "Разработка приложений Windows и Linux",
    ].map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service,
      },
    })),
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
            <BanerServices/>
            <ServicesServices/>
            <Partner/>
            <HowWeWork/>
            <Reveal>
                <Order/>
            </Reveal>
        </main>
    </>)
}