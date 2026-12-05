"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { RiMoonLine, RiSunLine } from "@remixicon/react"
import { Button } from "@/components/ui/button"

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <Button
            className="px-4 py-6 lg:px-5 lg:py-7 rounded-full w-fit bg-white dark:bg-black hover:bg-gray-100 active:bg-gray-100 dark:hover:bg-gray-800 dark:active:bg-gray-800 opacity-80"
            variant="outline"
            aria-label="Переключить тему"
            onClick={() => {
                if (mounted) {
                    setTheme(theme === "dark" ? "light" : "dark")
                }
            }}
        >
            {mounted && theme === "dark" ? (
                <RiSunLine className="text-[#fff200] size-5" />
            ) : (
                <RiMoonLine className="text-[#0062ff] size-5" />
            )}
        </Button>
    )
}