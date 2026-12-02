"use client"

import { useEffect } from "react"
import {
    motion,
    useMotionValue,
    useTransform,
    useInView,
    animate
} from "motion/react"
import { useRef } from "react"

interface AnimatedCounterProps {
    value: number
    duration?: number
    suffix?: string
    prefix?: string
}

export default function AnimatedCounter({
    value,
    duration = 2,
    suffix = "",
    prefix = ""
}: AnimatedCounterProps) {

    const ref = useRef<HTMLSpanElement>(null)
    const isInView = useInView(ref, { once: true })
    const count = useMotionValue(0)

    const rounded = useTransform(count, (latest) =>
        Math.round(latest)
    )

    useEffect(() => {
        if (!isInView) return

        const controls = animate(count, value, {
            duration,
            ease: "easeOut"
        })

        return () => controls.stop()
    }, [isInView, value, duration, count])

    return (
        <span ref={ref}>
            {prefix}
            <motion.span>{rounded}</motion.span>
            {suffix}
        </span>
    )
}