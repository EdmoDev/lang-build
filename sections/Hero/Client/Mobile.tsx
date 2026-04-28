"use client";
import { Dispatch, SetStateAction } from "react";
import Cursor from "@/components/Client/Cursor";
import PlaySVG from "@/components/SVGComponents/PlaySVG";
export default function HeroMobileClient({
  playIntro,
  setPlayIntro,
}: {
  setPlayIntro: Dispatch<SetStateAction<boolean>>;
  playIntro: boolean;
}) {
  return (
    <div
      className="absolute inset-0 grid place-items-center"
      onClick={() => setPlayIntro((prev) => !prev)}
    >
      <div className="absolute inset-0 overflow-hidden bg-[#0F172A]">
        <iframe
          src="https://www.youtube.com/embed/noe-ZL-C7XE?autoplay=1&mute=1&controls=0&loop=1&playlist=noe-ZL-C7XE&showinfo=0&rel=0&modestbranding=1&playsinline=1"
          className="absolute top-1/2 left-1/2 min-h-[120%] min-w-[120%] -translate-x-1/2 -translate-y-1/2 pointer-events-none md:hidden"
          style={{ border: "none", width: "300vw", height: "300vh" }}
          allow="autoplay; encrypted-media"
          title="Children's Program Mobile"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-[#0F172A]/20 pointer-events-none" />
      </div>
      <Cursor
        renderCursor={!playIntro}
        isMobile={true}
        className="absolute grid aspect-square w-11 place-items-center rounded-full"
      >
        <PlaySVG className="w-1/3" />
      </Cursor>
    </div>
  );
}
