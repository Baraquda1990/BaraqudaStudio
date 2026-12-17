import { Geist, Geist_Mono, Montserrat, Manrope } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner"
import Header from "../components/Header/Header";
import HeaderMobile from "@/components/Header/Header_mobile";
import Footer from "../components/Footer/Footer";
const manropeHeading = Manrope({subsets:['latin'],variable:'--font-heading'});
import type { Metadata } from "next"
const montserrat = Montserrat({subsets:['latin'],variable:'--font-sans'})
import Script from "next/script";
const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://baraqudastudio.kz"),

  title: {
    default: "Разработка сайтов под ключ | Создание веб-сайтов",
    template: "%s | Веб-разработка",
  },

  description:
    "Разработка сайтов под ключ для бизнеса. Создаем лендинги, корпоративные сайты, интернет-магазины и веб-приложения. Современный дизайн, адаптивная верстка и индивидуальный подход.",

  keywords: [
    "разработка сайтов",
    "создание сайтов",
    "разработка сайтов под ключ",
    "заказать сайт",
    "создание лендингов",
    "корпоративный сайт",
    "разработка интернет-магазинов",
    "веб-разработка",
    "Next.js разработка",
    "разработка веб-приложений",
    "создание сайтов Казахстан",
  ],

  authors: [{ name: "Damir Gilmanov" }],

  creator: "Damir Gilmanov",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: "Baraquda Studio",
    title: "Разработка сайтов под ключ | Создание веб-сайтов",
    description:
      "Создаем современные сайты для развития бизнеса: лендинги, корпоративные сайты, интернет-магазины и веб-приложения.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Разработка сайтов под ключ",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Разработка сайтов под ключ",
    description:
      "Современные сайты для бизнеса: от лендингов до сложных веб-проектов.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://baraqudastudio.kz/#organization",
      name: "baraquda studio",
      url: "https://baraqudastudio.kz",
      logo: "https://baraqudastudio.kz/logo.png",
      description:
        "Разработка сайтов, мобильных приложений и автоматизация бизнес-процессов.",
      email: "damir.gilmanov2015@yandex.ru",
      telephone: "+77751843819",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Актобе",
        streetAddress: "ул. 101 стр. Бригады, 10Б",
        addressCountry: "KZ",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://baraqudastudio.kz/#website",
      url: "https://baraqudastudio.kz",
      name: "baraquda studio",
      publisher: {
        "@id": "https://baraqudastudio.kz/#organization",
      },
      inLanguage: "ru",
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", montserrat.variable, manropeHeading.variable)}
    >
      <body className="bg-[#eff6fc] dark:bg-[#323334] min-h-screen flex flex-col">
      <Script
        src="https://www.googletagmanager.com/gtm.js?id=GTM-NPH5CMLQ"
        strategy="afterInteractive"
      />

      <Script id="google-tag-manager" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
        <ThemeProvider>
          <HeaderMobile/>
          <Header/>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
            }}
          />
          {children}
          <Footer/>
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
