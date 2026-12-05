"use client"
import { FormEvent, useState } from "react"
import { RiArrowRightLine } from "@remixicon/react"
import { Input } from "@/components/ui/input"
import { Select,SelectContent,SelectGroup,SelectItem,SelectLabel,SelectTrigger,SelectValue,} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "../ui/button"
import { toast } from "sonner"
export default function SubmitRequest(){
    const [loading, setLoading] = useState(false)
    const [selectedProject, setSelectedProject] = useState("")
    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        const form = e.currentTarget
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        if (!selectedProject) {
            toast.error("Выберите тип проекта")
            return
        }
        const data = {
            name: formData.get("name"),
            phone: formData.get("phone"),
            email: formData.get("email"),
            projectType: selectedProject,
            description: formData.get("description"),
        }
        try {
            setLoading(true)
            const response = await fetch("/api/request", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })
            const result = await response.json()
            if (!response.ok) {
                const firstError = Object.values(result.errors ?? {})
                    .flat()
                    .find((error): error is string => typeof error === "string");

                throw new Error(
                    firstError || result.message || "Ошибка отправки заявки"
                )
            }
            toast.success("Заявка успешно отправлена!", {
                description: "Мы свяжемся с вами в ближайшее время.",
            })
            form.reset()
            setSelectedProject("")
        } catch (error) {
            console.error("Submit request error:", error);

            toast.error(
                error instanceof Error
                ? error.message
                : "Не удалось отправить заявку",
                {
                description: "Попробуйте ещё раз немного позже.",
                }
            )
        } finally {
            setLoading(false)
        }
    }
    return(
        <section className="flex flex-col my-5 space-y-2 bg-white px-5 sm:px-10 py-5 rounded-3xl h-full dark:bg-transparent dark:border-2">
            <h2 className="text-2xl font-bold mt-2">Оставить заявку на проект</h2>
            <p className="text-md/5 dark:text-gray-300">
                Расскажите о вашей задаче - мы свяжемся с вами <br/>в ближайшее время и предложим оптимальное решение.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                    <Input name="name" required placeholder="Ваше имя *" className="px-5 py-6 bg-white border-2 border-[#e9f3fd] 
                    dark:bg-[#2a2a2c] dark:border-gray-200 dark:text-gray-200 dark:border-1 dark:placeholder:text-border-gray-200" />
                    <Input name="phone" type="tel" required placeholder="Телефон *" className="px-5 py-6 bg-white border-2 border-[#e9f3fd]
                    dark:bg-[#2a2a2c] dark:border-gray-200 dark:text-gray-200 dark:border-1 dark:placeholder:text-border-gray-200" />
                    <Input name="email" type="email" required placeholder="E-mail *" className="px-5 py-6 bg-white border-2 border-[#e9f3fd]
                    dark:bg-[#2a2a2c] dark:border-gray-200 dark:text-gray-200 dark:border-1 dark:placeholder:text-border-gray-200" />
                    <Select name="projectType" required value={selectedProject} onValueChange={(value) => setSelectedProject(value ?? "")}>
                    <SelectTrigger className="px-5 py-6 bg-white border-2 border-[#e9f3fd] w-full
                    dark:bg-[#2a2a2c] dark:border-gray-200 dark:text-gray-200 dark:border-1 dark:placeholder:text-border-gray-200">
                        <SelectValue placeholder="Тип проекта" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                        <SelectItem value="Лендинг">Лендинг</SelectItem>
                        <SelectItem value="Сайт визитка">Сайт визитка</SelectItem>
                        <SelectItem value="Интернет магазин">Интернет магазин</SelectItem>
                        <SelectItem value="Сайт каталог">Сайт каталог</SelectItem>
                        <SelectItem value="Корпоративные сайты">Корпоративные сайты</SelectItem>
                        <SelectItem value="Автоматизация">Автоматизация</SelectItem>
                        <SelectItem value="Мобильная разработка">Мобильная разработка</SelectItem>
                        <SelectItem value="Десктопные приложения">Десктопные приложения</SelectItem>
                        <SelectItem value="Редизайн сайтов">Редизайн сайтов</SelectItem>
                        <SelectItem value="Интеграции">Интеграции</SelectItem>
                        <SelectItem value="Поддержка сайта">Поддержка сайта</SelectItem>
                        <SelectItem value="Парсинг">Парсинг</SelectItem>
                        <SelectItem value="Телеграм бот">Телеграм бот</SelectItem>
                        <SelectItem value="Бот автоматизации браузера">Бот автоматизации браузера</SelectItem>
                        <SelectItem value="Бот автоматизации рутинных задач">Бот автоматизации рутинных задач</SelectItem>
                        <SelectItem value="CRM-системы">CRM-системы</SelectItem>
                        <SelectItem value="Администрирование">Администрирование</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                    </Select>
            </div>
            <Textarea name="description" placeholder="Расскажите о вашем проекте" 
            className="px-5 py-6 bg-white border-2 border-[#e9f3fd] min-h-[250px] mt-2
            dark:bg-[#2a2a2c] dark:border-gray-200 dark:text-gray-200 dark:border-1 dark:placeholder:text-border-gray-200"/>
            <Button type="submit" disabled={loading} className="py-5 mt-2">{loading ? "Отправка..." : "Отправить заявку"} <RiArrowRightLine/></Button>
            </form>
        </section>  
    )
}