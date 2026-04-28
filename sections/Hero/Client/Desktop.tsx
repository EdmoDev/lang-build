"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { Dispatch, SetStateAction, useRef } from "react";
import { useCursor } from "@/hooks/useCursor";
import Cursor from "@/components/Client/Cursor";
import useMaskImage from "@/hooks/useMaskImage";
import PlaySVG from "@/components/SVGComponents/PlaySVG";

interface HeroDesktopClientProps {
  setPlayIntro: Dispatch<SetStateAction<boolean>>;
}
export default function HeroDesktopClient({
  setPlayIntro,
}: HeroDesktopClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "50vh start"],
  });
  const maskImage = useMaskImage(scrollYProgress, false, {
    divisions: 24,
    inset: 0.15,
    gap: 0.3,
    vh: 100,
  });
  const { handlers, cursorProps } = useCursor();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  return (
    <>
      <div className="absolute inset-0 overflow-clip" ref={containerRef}>
        <motion.div style={{ y, maskImage }} className="relative h-full overflow-hidden bg-[#0F172A]">
          {/* YouTube background video — fills the hero */}
          <iframe
            src="https://www.youtube.com/embed/noe-ZL-C7XE?autoplay=1&mute=1&controls=0&loop=1&playlist=noe-ZL-C7XE&showinfo=0&rel=0&modestbranding=1&playsinline=1"
            className="absolute top-1/2 left-1/2 min-h-[120%] min-w-[120%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{ border: "none", width: "177.78vh", height: "100vh" }}
            allow="autoplay; encrypted-media"
            title="Children's Program"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-[#0F172A]/20 pointer-events-none" />
        </motion.div>
        <motion.div
          className="absolute inset-x-0 top-0 flex h-screen cursor-pointer flex-col justify-end gap-8"
          {...handlers}
          onClick={() => {
            handlers.onMouseLeave();
            setPlayIntro((prev) => !prev);
          }}
        />
      </div>
      <Cursor
        {...cursorProps}
        className="-translate-x-1/2 -translate-y-1/2 rounded-full p-6"
      >
        <PlaySVG />
      </Cursor>
    </>
  );
}
