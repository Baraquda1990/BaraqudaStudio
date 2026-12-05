import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
const SITE_URL = "https://ВАШ-ДОМЕН.kz"
export default function BreadcrumbAbout() {
  const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
  {
  "@type": "ListItem",
  position: 1,
  name: "Главная",
  item: SITE_URL,
  },
  {
  "@type": "ListItem",
  position: 2,
  name: "О нас",
  item: `${SITE_URL}/about`,
  },
  ],
  }
  return (<>
    <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
    __html: JSON.stringify(jsonLd).replace(/</g, "\u003c"),
    }}
    />
    <Breadcrumb>
      <BreadcrumbList className="text-md">
        <BreadcrumbItem>
          <BreadcrumbLink href="/">
            Главная
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          /
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>О нас</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  </>)
}
