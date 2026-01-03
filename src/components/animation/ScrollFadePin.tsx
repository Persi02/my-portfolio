"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "@/lib/gsap";

interface ScrollFadePinProps {
  children: React.ReactNode;
  start?: string; // position où le pin commence
  end?: string; // durée du pin
}

export default function ScrollFadePin({
  children,
  start = "top top",
  end = "+=300",
}: ScrollFadePinProps) {
  const el = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.current,
        { opacity: 0, y: 120 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el.current,
            start: "top 75%",
            end: end,
            pin: true,
            scrub: true, // suit ton scroll → smooth
            markers: false,
            // mettre true si tu veux tester
          },
        }
      );
    });

    return () => ctx.revert();
  }, [start, end]);

  return <div ref={el}>{children}</div>;
}
