"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  x?: number;
}

export default function FadeIn({
  children,
  delay = 0,
  y,
  className,
  x,
}: FadeInProps) {
  const el = useRef<HTMLDivElement>(null); // Utilisez le type approprié

  useLayoutEffect(() => {
    // 1. L'état initial est déjà défini dans le style du <div>

    const ctx = gsap.context(() => {
      gsap.to(el.current, {
        // *Utilisez gsap.to, car l'état de départ est déjà là*
        opacity: 1,
        x: 0, // L'état final souhaité
        y: 0, // L'état final souhaité
        duration: 0.8,
        ease: "power3.out",
        delay,
      });
    });

    return () => ctx.revert();
  }, [delay, y, x]);
  console.log(y);

  return (
    <div
      ref={el}
      className={`${
        y && y > 0 ? `translate-y-10` : y && y < 0 ? `-translate-y${y}` : ""
      } ${
        x && x > 0 ? `translate-x-10` : x && x < 0 ? `-translate-x${x}` : ""
      } opacity-0 ${className}`} // **AJOUT CLÉ : Styles de l'état initial**"// **AJOUT CLÉ : Styles de l'état initial**
    >
      {children}
    </div>
  );
}
