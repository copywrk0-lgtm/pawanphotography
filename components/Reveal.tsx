"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = ref.current;
    const ob = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        ob.disconnect();
      }
    }, { threshold: 0.1 });

    ob.observe(node);
    const frame = window.requestAnimationFrame(() => setEnhanced(true));
    return () => {
      window.cancelAnimationFrame(frame);
      ob.disconnect();
    };
  }, []);

  return <div ref={ref} className={`reveal ${enhanced ? "reveal-enhanced" : ""} ${visible ? "visible" : ""} ${className}`}>{children}</div>;
}
