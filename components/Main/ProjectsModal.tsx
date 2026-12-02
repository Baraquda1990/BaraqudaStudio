"use client";

import Image from "next/image";
import { X, ExternalLink } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Project One",
    description: "Modern digital experience for a creative brand.",
    image: "/projects/project-1.jpg",
    link: "https://example.com",
    category: "Web Design",
  },
  {
    title: "Project Two",
    description: "A modern platform with a focus on user experience.",
    image: "/projects/project-2.jpg",
    link: "https://example.com",
    category: "Development",
  },
  {
    title: "Project Three",
    description: "Creative landing page and visual identity.",
    image: "/projects/project-3.jpg",
    link: "https://example.com",
    category: "Branding",
  },
  {
    title: "Project Four",
    description: "Minimalistic interface for a digital product.",
    image: "/projects/project-4.jpg",
    link: "https://example.com",
    category: "UI/UX",
  },
];

export default function ProjectsModal() {
  return (
    <Dialog>
      <DialogTrigger>
        <Button size="lg">
          Смотреть все проекты
        </Button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="!left-0 !top-0 !translate-x-0 !translate-y-0 
        w-screen !max-w-none h-dvh max-h-dvh
        rounded-none border-0 p-0 gap-0
        flex flex-col"
      >
        {/* Header */}
        <DialogHeader className="px-5 md:px-10 py-6 border-b flex flex-row items-center justify-between">
          <div>
            <DialogTitle className="text-2xl md:text-4xl font-semibold">
              Selected Projects
            </DialogTitle>
            <p className="text-sm text-muted-foreground mt-1">
              A collection of my recent work
            </p>
          </div>

          <DialogTrigger>
            <Button variant="outline" size="icon" aria-label="Закрыть">
              <X className="h-5 w-5" />
            </Button>
          </DialogTrigger>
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
            {projects.length} Projects
          </span>

          <span className="text-xs text-muted-foreground">
            © Portfolio
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}