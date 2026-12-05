"use client";

import Image from "next/image";
import { X, ExternalLink } from "lucide-react";
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { RiArrowRightLine } from "@remixicon/react"
const projects = [
  {
    title: "AppSosa",
    description: "Современный сайт-визитка для представления компании, её услуг и преимуществ. Лаконичный дизайн, удобная навигация и адаптивная версия для всех устройств.",
    image: "/project-1.jpg",
    link: "https://appsosa.am",
    category: "Сайт визитка",
  },
  {
    title: "AltairKids",
    description: "Интернет-магазин детской одежды с удобным каталогом товаров, разделением ассортимента для мальчиков и девочек, новинками и распродажами. Современный дизайн и удобная навигация для комфортного выбора и покупки товаров.",
    image: "/01.jpg",
    link: "https://altairkids.shop",
    category: "Интернет-магазин",
  },
  {
    title: "Eat Me",
    description: "Мобильное приложение для заказа и доставки еды. Удобный каталог заведений и блюд, интуитивно понятный интерфейс и простой процесс оформления заказа.",
    image: "/project_04.jpg",
    link: "https://play.google.com/store/apps/details?id=am.appsosa.app&hl=ru",
    category: "Мобильное приложение",
  },
  {
    title: "Math Puzzle",
    description: "Интерактивная математическая игра-головоломка, которая помогает развивать логическое мышление, внимательность и навыки устного счёта. Игрокам предстоит решать математические задачи, проходить уровни и проверять свои способности.",
    image: "/project_03.jpg",
    link: "https://mathpuzzle.fun",
    category: "Веб-игра",
  },
  {
    title: "Karaoke Player",
    description: "Приложение для караоке с удобным управлением воспроизведением музыкальных композиций. Интерфейс позволяет организовать музыкальную библиотеку, выбирать песни и наслаждаться караоке в комфортном формате.",
    image: "/project_05.jpg",
    link: "https://github.com/Baraquda1990/karaoke_player",
    category: "Desktop-приложение",
  },
  {
    title: "FinOnePage",
    description: "Одностраничный презентационный сайт для компании в сфере бизнес-кредитования. Видеопрезентация услуг, информативные блоки и форма обратной связи для привлечения потенциальных клиентов и отправки заявок.",
    image: "/project_06.jpg",
    link: "https://baraquda1990.github.io/finOnePage/",
    category: "Лендинг",
  },
  {
    title: "RentDecor",
    description: "Интернет-магазин аренды мебели, декора и посуды для мероприятий. Каталог с категориями товаров, удобная навигация, просмотр ассортимента и оформление заказов. Сайт помогает клиентам подобрать всё необходимое для свадеб, торжеств и других мероприятий.",
    image: "/project_07.jpg",
    link: "http://85.29.147.68/",
    category: "Интернет-магазин",
  },
  {
    title: "BetSignals",
    description: "Веб-сервис для отслеживания игровых событий и автоматического формирования сигналов на основе повторяющихся результатов. Система поддерживает уведомления в реальном времени, личный кабинет, подписки, статистику и интеграцию с Telegram-ботом.",
    image: "/project_08.jpg",
    link: "https://github.com/Baraquda1990/betsignals",
    category: "Web-приложение",
  },
];

export default function ProjectsModal() {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button size="lg" className="justify-self-center text-lg font-semibold flex text-sm xl:text-lg px-7 py-7 mt-3
                    items-center gap-2 rounded-full text-[#0073fe] border-2 border-[#9ec8fc] bg-transparent
                    hover:bg-[#0073fe] active:bg-[#0073fe] transition duration-200 transform w-fit cursor-pointer
                    hover:border-[#0073fe] hover:text-white dark:text-white dark:border-white dark:bg-[#2a2a2c] 
                    dark:hover:bg-[#0073fe] dark:active:bg-[#0073fe]">
          Смотреть все проекты <RiArrowRightLine size={25}/>
        </Button>
      }>
      </DialogTrigger>

      <DialogContent
        showCloseButton={true}
        className="!left-0 !top-0 !translate-x-0 !translate-y-0 w-screen !max-w-none h-dvh max-h-dvh rounded-none border-0 p-0 gap-0 flex flex-col">
        {/* Header */}
        <DialogHeader className="px-5 md:px-10 py-6 border-b flex flex-row items-center justify-between">
          <div>
            <DialogTitle className="text-2xl md:text-4xl font-semibold">
              Наши проекты
            </DialogTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Коллекция наших работ
            </p>
          </div>

          {/*<DialogTrigger render={
            <Button variant="outline" size="icon" aria-label="Закрыть" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          }>
          </DialogTrigger>*/}
        </DialogHeader>

        {/* Projects */}
        <div className="flex-1 overflow-y-auto px-5 md:px-10 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="group flex flex-col"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute top-4 left-4 rounded-full bg-background/80 backdrop-blur-md px-3 py-1 text-xs">
                    {project.category}
                  </span>
                </div>

                {/* Info */}
                <div className="flex items-start justify-between gap-4 py-5">
                  <div>
                    <span className="text-xs text-muted-foreground">
                      0{index + 1}
                    </span>

                    <h3 className="text-xl md:text-2xl font-semibold mt-1">
                      {project.title}
                    </h3>

                    <p className="text-sm text-muted-foreground mt-2">
                      {project.description}
                    </p>
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Открыть ${project.title}`}
                    className="shrink-0 rounded-full border p-3 transition-colors hover:bg-foreground hover:text-background"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t px-5 md:px-10 py-4 flex justify-between items-center">
          <span className="text-sm text-muted-foreground">
            {projects.length} Проекты
          </span>

          <span className="text-xs text-muted-foreground">
            © Portfolio
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}