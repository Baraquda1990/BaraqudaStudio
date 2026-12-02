import { Geist, Geist_Mono, Montserrat, Manrope } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner"
import Header from "../components/Header/Header";
import HeaderMobile from "@/components/Header/Header_mobile";
import Footer from "../components/Footer/Footer";
const manropeHeading = Manrope({subsets:['latin'],variable:'--font-heading'});

const montserrat = Montserrat({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", montserrat.variable, manropeHeading.variable)}
    >
      <body className="bg-[#eff6fc] dark:bg-[#323334] min-h-screen flex flex-col">
        <ThemeProvider>
          <HeaderMobile/>
          <Header/>
          {children}
          <Footer/>
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
