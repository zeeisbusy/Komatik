"use client";

import { useEffect, useRef, useState } from "react";

interface FadeInOutProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  skipInitial?: boolean;
}

export default function FadeInOut({ children, className = "", delay = 0, skipInitial = false }: FadeInOutProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(skipInitial ? true : false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}