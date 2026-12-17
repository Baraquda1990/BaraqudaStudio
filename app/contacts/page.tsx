import BanerContacts from "@/components/Contacts/Baner"
import OurContactDetails from "@/components/Contacts/OurContactDetails"
import SubmitRequest from "@/components/Contacts/SubmitRequest"
import HowWeCanHelp from "@/components/Contacts/HowWeCanHelp"
import WhyChooseUs from "@/components/Contacts/WhyChooseUs"
import FrequentlyAskedQuestions from "@/components/Contacts/FrequentlyAskedQuestions"
import Order from "@/components/Main/Order"
import Reveal from "@/components/Animate/Reveal"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Контакты — Заказать разработку сайта и приложений | baraquda studio",

  description:
    "Свяжитесь с baraquda studio и обсудите свой проект. Разработка сайтов, интернет-магазинов, мобильных приложений, Telegram-ботов и автоматизация бизнеса. Актобе, Казахстан. Консультация и обратная связь в течение 1 часа.",

  keywords: [
    "baraquda studio",
    "контакты baraquda studio",
    "заказать разработку сайта",
    "заказать создание сайта",
    "разработка сайтов Актобе",
    "веб-студия Актобе",
    "IT-компания Актобе",
    "разработка сайтов Казахстан",
    "создание интернет-магазинов",
    "разработка мобильных приложений",
    "автоматизация бизнеса",
    "разработка Telegram ботов",
    "заказать веб-приложение",
    "техническая поддержка сайтов",
    "консультация по разработке сайта",
  ],
  alternates: {
    canonical: `https://baraqudastudio.kz/contacts`,
  },
  openGraph: {
    title: "Контакты — baraquda studio",
    description:
      "Обсудим ваш проект? Свяжитесь с baraquda studio для разработки сайтов, приложений и автоматизации бизнеса. Телефон, Email, Telegram. Актобе, Казахстан.",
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
  "@type": "ContactPage",
  "@id": "https://baraqudastudio.kz/contacts#contactpage",
  name: "Контакты — baraquda studio",
  description:
    "Свяжитесь с baraquda studio для обсуждения разработки сайтов, приложений и автоматизации бизнеса.",
  url: "https://baraqudastudio.kz/contacts",
  mainEntity: {
    "@type": "Organization",
    "@id": "https://baraqudastudio.kz/#organization",
    name: "baraquda studio",
    telephone: "+77751843819",
    email: "damir.gilmanov2015@yandex.ru",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Актобе",
      streetAddress: "ул. 101 стр. Бригады, 10Б",
      addressCountry: "KZ",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+77751843819",
      email: "damir.gilmanov2015@yandex.ru",
      contactType: "customer support",
      availableLanguage: ["Russian"],
    },
    sameAs: [
      "https://t.me/DanilSurov89",
    ],
  },
}

export default function Page(){
    return(<>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
    }}/>
    
        <main className="max-w-[1260px] mx-auto flex-1 pt-[100px]">
            <BanerContacts/>
            <OurContactDetails/>
            <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mx-3">
                <div className="lg:col-span-7">
                    <SubmitRequest/>
                </div>
                <div className="lg:col-span-5">
                    <HowWeCanHelp/>
                </div>
            </div>
            </Reveal>
            <WhyChooseUs/>
            <Reveal>
                <FrequentlyAskedQuestions/>
            </Reveal>
            <Reveal>
                <Order/>
            </Reveal>
        </main>
    </>)
}