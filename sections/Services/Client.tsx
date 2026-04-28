"use client";
import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import CloseIcon from "@/components/SVGComponents/CloseIcon";
import NavigateSVG from "@/components/SVGComponents/NavigateSVG";
import Link from "next/link";

const services = [
  {
    id: "01",
    category: "Children",
    title: "Children's Speech Therapy",
    subtitle: "Assessment, Treatment & Consultation",
    description:
      "We offer comprehensive formal evaluations using standardized assessment tools. Our therapy sessions are individualized to meet the unique needs of each child. Goals are thoughtfully developed based on your child's strengths and areas of need.",
    detail: "We use engaging, interest-based activities to promote motivation, participation, and skill development. All while having fun! We also provide consultation services in external settings such as schools and day cares.",
    pricing: "Assessment: $145/hr · Treatment 60min: $145 · Treatment 30min: $80",
    image: "/slb-services/childrens-therapy.png",
    link: "/childrens-speech-therapy",
    video: "https://www.youtube.com/embed/noe-ZL-C7XE",
  },
  {
    id: "02",
    category: "Adults",
    title: "Adult Speech Therapy",
    subtitle: "Personalized Communication Support",
    description:
      "SLB offers personalized, evidence-based speech and language services for adults, addressing speech clarity, fluency, voice disorders, language difficulties, memory, social communication challenges, and accent training.",
    detail: "Our experienced team collaborates with your family and other service providers to ensure comprehensive care. This approach promotes consistent progress across environments and supports your communication goals.",
    pricing: "Initial Consultation: $185 · 60min session: $145 · 30min session: $80",
    image: "/slb-services/adult-therapy.jpg",
    link: "/adult-speech-therapy",
    video: "https://www.youtube.com/embed/Bvp5UoIBMTY",
  },
  {
    id: "03",
    category: "Assessment",
    title: "Psychological Assessment",
    subtitle: "Autism, ADHD & Developmental Evaluation",
    description:
      "We provide comprehensive, evidence-based Autism Spectrum Disorder (ASD) assessments for children aged 2.5 to 12 years. Our assessments follow a multidisciplinary approach with a Registered Doctoral Psychologist and Speech-Language Pathologist.",
    detail: "We specialize in providing families with clarity, thoughtful guidance, and a roadmap for next steps so you can move forward with confidence and appropriate supports in place. No waitlist — book today!",
    pricing: "Initial Consultation: $400 · Full Assessment: $3,000",
    image: "/slb-services/psych-assessment.png",
    link: "/psychological-assessment",
  },
  {
    id: "04",
    category: "Therapy",
    title: "Stuttering Therapy",
    subtitle: "Personalized & Evidence-Based",
    description:
      "At Speech & Language Builders, we understand that stuttering is different for everyone. Whether you're seeking support for a child, teen, or adult, we provide therapy that is individualized, supportive, and evidence-based.",
    detail: "We focus on the whole person. Stuttering affects more than speech. We consider emotions, confidence, daily communication demands, and how you feel about speaking — because lasting progress starts with understanding the full picture.",
    pricing: "Contact us for pricing",
    image: "/slb-services/stuttering-therapy.png",
    link: "/stuttering-therapy",
  },
  {
    id: "05",
    category: "Programs",
    title: "Music Therapy",
    subtitle: "\"Music in Me\" Creative Group Program",
    description:
      "A 5-session group music therapy program for children 2–6 years of age, designed to support communication, social connection, and emotional expression through the joy of music.",
    detail: "Using rhythm, melody, and movement, children explore their voices and build early interaction skills — all in a playful, inclusive environment. Quality bonding time — each child attends with one parent or guardian.",
    pricing: "$375 ($75 per session)",
    image: "/slb-services/music-therapy.jpg",
    link: "/music-therapy",
  },
];

export default function ServicesClient() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeService = services[activeIndex];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0F172A] text-[#F8FAFC]">
      {/* Background Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.24, 0.43, 0.15, 0.97] }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={activeService.image}
            alt={activeService.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/90 via-[#020617]/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Main Content — Bottom Left */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end px-3-75 pb-36 md:px-16 md:pb-40">
        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${activeIndex}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: [0.24, 0.43, 0.15, 0.97] }}
            className="md:w-1/2"
          >
            <div className="mb-6 text-sm uppercase tracking-[0.25em] opacity-60">
              {activeService.category} | {activeService.id}
            </div>
            <h2
              className="mb-5 cursor-pointer text-30 font-light transition-opacity hover:opacity-80 md:text-40"
              onClick={() => setDrawerOpen(true)}
            >
              {activeService.title}
            </h2>
            <p className="mb-8 max-w-[500px] text-base font-light leading-relaxed opacity-70 md:text-lg">
              {activeService.subtitle}
            </p>
            <button
              onClick={() => setDrawerOpen(true)}
              className="group flex items-center gap-3 text-sm uppercase tracking-[0.2em] opacity-80 transition-opacity hover:opacity-100"
            >
              <span>Explore Program</span>
              <NavigateSVG style={{ fill: "#F8FAFC" }} className="size-2.5 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnail Grid — Bottom Right */}
      <div className="absolute bottom-8 right-3-75 z-20 flex gap-3 md:bottom-16 md:right-16 md:gap-4">
        {services.map((service, index) => (
          <button
            key={service.id}
            onClick={() => {
              setActiveIndex(index);
              setDrawerOpen(false);
            }}
            className={`group cursor-pointer overflow-hidden transition-all duration-500 ${
              activeIndex === index
                ? "w-20 opacity-100 md:w-32"
                : "w-10 opacity-40 hover:opacity-70 md:w-16"
            }`}
          >
            <div className="relative mb-2 aspect-[4/3] w-full overflow-hidden rounded-sm">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="128px"
              />
              {activeIndex === index && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F8FAFC]"
                />
              )}
            </div>
            <div className="text-xs tracking-widest opacity-80">{service.id}</div>
          </button>
        ))}
      </div>

      {/* Slide-in Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", ease: [0.24, 0.43, 0.15, 0.97], duration: 0.7 }}
              className="fixed inset-y-0 right-0 z-50 flex w-full flex-col bg-[#020617] text-[#F8FAFC] shadow-2xl md:w-[42vw]"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-8 py-6">
                <span className="text-sm uppercase tracking-[0.2em]">
                  {activeService.id} — {activeService.category}
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="cursor-pointer rounded-full p-2 transition-colors hover:bg-white/10"
                >
                  <CloseIcon className="h-5 w-5 [&_path]:stroke-white" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex flex-1 flex-col gap-8 overflow-y-auto p-8">
                {/* Service Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md">
                  <Image
                    src={activeService.image}
                    alt={activeService.title}
                    fill
                    className="object-cover"
                    sizes="42vw"
                  />
                </div>

                {/* YouTube Video if available */}
                {activeService.video && (
                  <div className="relative aspect-video w-full overflow-hidden rounded-md">
                    <iframe
                      src={`${activeService.video}?autoplay=0&rel=0&modestbranding=1`}
                      title={`${activeService.title} video`}
                      className="absolute inset-0 h-full w-full"
                      style={{ border: "none" }}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}

                <h3 className="text-24 font-light md:text-30">{activeService.title}</h3>
                <p className="text-lg leading-relaxed opacity-80">
                  {activeService.description}
                </p>
                <p className="text-base leading-relaxed opacity-60">
                  {activeService.detail}
                </p>

                {/* Pricing */}
                <div className="rounded-md border border-white/10 px-6 py-4">
                  <div className="mb-1 text-xs uppercase tracking-widest opacity-50">Pricing</div>
                  <div className="text-base">{activeService.pricing}</div>
                </div>

                {/* CTA */}
                <Link
                  href={activeService.link}
                  className="group mt-4 flex items-center justify-between rounded-sm bg-[#1E293B] px-6 py-5 text-lg transition-colors hover:bg-[#334155]"
                >
                  <span>View Full Details</span>
                  <NavigateSVG style={{ fill: "#F8FAFC" }} className="size-3 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
