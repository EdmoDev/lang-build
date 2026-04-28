"use client";
import Image, { StaticImageData } from "next/image";
import { motion } from "motion/react";
import StyledLinkClient from "@/components/Client/StyledLinkClient";
import { useImageReveal } from "@/hooks/useImageReveal";

interface LinkType {
  title: string;
  href: string;
  img: string;
}
export default function SustainableRetreatClient() {
  const { imgContainerRef, handleFocus } = useImageReveal();
  const links: LinkType[] = [
    {
      title: "Children's Speech Therapy",
      href: "/childrens-speech-therapy",
      img: "/slb-services/childrens-therapy.png",
    },
    {
      title: "Adult Speech Therapy",
      href: "/adult-speech-therapy",
      img: "/slb-services/adult-therapy.jpg",
    },
    {
      title: "Stuttering Therapy",
      href: "/stuttering-therapy",
      img: "/slb-services/stuttering-therapy.png",
    },
    {
      title: "Voice Therapy",
      href: "/voice-therapy",
      img: "/slb-services/voice-therapy.jpg",
    },
    {
      title: "Autism Services",
      href: "/autism-services",
      img: "/slb-services/psych-assessment.png",
    },
  ];

  return (
    <>
      <div ref={imgContainerRef} className="relative overflow-hidden md:w-fit">
        <Image
          src={links[links.length - 1].img}
          alt="placeholder"
          width={800}
          height={600}
          aria-hidden={true}
          className="invisible w-full max-md:aspect-[0.82] md:h-full md:w-auto"
        />
        {links.map((eachLink, i) => (
          <motion.div
            key={`image-${i + 1}`}
            data-index={i}
            className="absolute inset-0"
            style={{ zIndex: -i }}
          >
            <Image
              src={eachLink.img}
              alt={eachLink.title}
              width={800}
              height={600}
              className="size-full object-cover md:w-auto"
            />
          </motion.div>
        ))}
      </div>
      <div className="-mx-8-25 grid grid-rows-5 divide-y divide-[#F8FAFC] border-y border-[#F8FAFC] md:col-span-2 md:col-start-2 md:row-start-2 md:mx-0">
        {links.map((eachLink, index) => (
          <StyledLinkClient
            handleFocus={handleFocus}
            sNo={index + 1}
            href={eachLink.href}
            key={`link-${index + 1}`}
          >
            {eachLink.title}
          </StyledLinkClient>
        ))}
      </div>
    </>
  );
}
