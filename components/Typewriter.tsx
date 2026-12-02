
"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
  cursor?: boolean;
  once?: boolean;
  amount?: number;
  className?: string;
}

export default function Typewriter({
  text,
  speed = 80,
  delay = 500,
  cursor = true,
  once = true,
  amount = 0.3,
  className = "",
}: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [started, setStarted] = useState(false);

  const ref = useRef<HTMLSpanElement>(null);

  const inView = useInView(ref, {
    once,
    amount,
  });

  useEffect(() => {
    if (!inView || started) return;

    const timeout = setTimeout(() => {
      setStarted(true);
    }, delay);

    return () => clearTimeout(timeout);
  }, [inView, delay, started]);

  useEffect(() => {
    if (!started) return;

    let index = 0;

    const interval = setInterval(() => {
      index++;

      setDisplayedText(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [started, text, speed]);

  return (
    <span
      ref={ref}
      className={`inline ${className}`}
    >
      <span aria-hidden="true">
        {displayedText}
        {cursor && (
          <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-current" />
        )}
      </span>

      <span className="sr-only">{text}</span>
    </span>
  );
}
