"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "@/lib/gsap";

interface ScrollFadeInProps {
  children: React.ReactNode;
  y?: number;
  once?: boolean; // animation joue une seule fois
  delay?: number;
}

export default function ScrollFadeIn({
  children,
  y = 50,
  once = true,
  delay = 0,
}: ScrollFadeInProps) {
  const el = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(el.current, {
        opacity: 0,
        y,
        duration: 1,
        ease: "power3.out",
        delay,
        scrollTrigger: {
          trigger: el.current,
          start: "top 90%",
          markers: false, // commence quand l’élément touche 80% de l’écran
          toggleActions: once
            ? "play none none none"
            : "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, [delay, y, once]);

  return <div ref={el}>{children}</div>;
}
