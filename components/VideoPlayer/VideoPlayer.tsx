"use client";
import React, { Dispatch, SetStateAction } from "react";
import { AnimatePresence, motion } from "motion/react";

interface VideoPlayerProps {
  setPlayIntro: Dispatch<SetStateAction<boolean>>;
  playIntro: boolean;
  handlers?: {
    onMouseEnter: (e: React.MouseEvent<HTMLDivElement>) => void;
    onMouseLeave: () => void;
    onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
  };
}
export default function VideoPlayer({
  setPlayIntro,
  playIntro,
  handlers,
}: VideoPlayerProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPlayIntro(false);
    handlers?.onMouseLeave();
  };
  return (
    <>
      <AnimatePresence>
        {playIntro && (
          <motion.div
            key="video-container"
            onClick={handleClick}
            {...handlers}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={{
              initial: { clipPath: "inset(100% 0% 0% 0%)" },
              animate: {
                clipPath: "inset(0% 0% 0% 0%)",
                transition: {
                  ease: [0.24, 0.43, 0.15, 0.97],
                  duration: 0.8,
                },
              },
              exit: {
                clipPath: "inset(0% 0% 100% 0%)",
                transition: {
                  ease: [0.24, 0.43, 0.15, 0.97],
                  duration: 0.8,
                  delay: 0.25,
                },
              },
            }}
            className="fixed top-0 z-[100] grid h-screen w-full cursor-pointer place-items-center bg-[#1a1a1a] px-3-75"
          >
            <div className="flex h-auto w-full flex-col md:w-[140vh]">
              <div className="relative aspect-video w-full">
                <iframe
                  src="https://www.youtube.com/embed/noe-ZL-C7XE?autoplay=1&rel=0&modestbranding=1"
                  title="Speech & Language Builders - Children's Program"
                  className="absolute inset-0 h-full w-full rounded-md"
                  style={{ border: "none" }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-white/60">
                <span className="text-sm">Children&apos;s Program — Speech &amp; Language Builders</span>
                <span className="text-xs">Click anywhere to close</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
