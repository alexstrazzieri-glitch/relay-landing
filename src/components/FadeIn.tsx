"use client";
import { useInView } from "@/hooks/useInView";
import type { ReactNode, RefObject } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeIn({ children, delay = 0, className = "" }: Props) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref as RefObject<HTMLDivElement>}
      className={`transition-all duration-700 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
