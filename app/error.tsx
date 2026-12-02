"use client"

import { Button } from "@/components/ui/button"

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center px-5">
      <h1 className="text-4xl font-bold">
        Что-то пошло не так!
      </h1>

      <p className="text-muted-foreground">
        Произошла непредвиденная ошибка.
      </p>

      <Button onClick={() => reset()}>
        Попробовать снова
      </Button>
    </div>
  )
}