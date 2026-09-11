"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const ob = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); ob.disconnect(); }
    }, { threshold: 0.12 });
    ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "visible" : ""} ${className}`}>{children}</div>;
}
