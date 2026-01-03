"use client";

import { useRef, useLayoutEffect, useState } from "react";
import { gsap } from "gsap";

export default function HeaderHideOnScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const el = useRef<HTMLDivElement>(null);
  const [lastScroll, setLastScroll] = useState(0);

  useLayoutEffect(() => {
    const header = el.current;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (header) {
        if (currentScroll > lastScroll) {
          // Scroll down → hide header
          gsap.to(header, {
            y: -header.offsetHeight,
            duration: 0.3,
            ease: "power2.out",
          });
        } else {
          // Scroll up → show header
          gsap.to(header, { y: 0, duration: 0.3, ease: "power2.out" });
        }
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <div ref={el} className="fixed z-100 container">
      {children}
    </div>
  );
}
