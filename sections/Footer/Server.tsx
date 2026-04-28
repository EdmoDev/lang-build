import DashedLink from "@/components/Server/DashedLink";
import StayConnected from "../../components/Server/StayConnected";
import Link from "next/link";
import ContactUs from "../../components/Server/ContactUs";
import Image from "next/image";

interface LinkItem {
  href: string;
  link: string;
}

export default function Footer() {
  const data: LinkItem[] = [
    { href: "/", link: "Home" },
    {
      href: "/our-team",
      link: "Our Team",
    },
    {
      href: "/childrens-speech-therapy",
      link: "Children's Therapy",
    },
    {
      href: "/adult-speech-therapy",
      link: "Adult Therapy",
    },
    {
      href: "/autism-services",
      link: "Autism Services",
    },
    {
      href: "/psychological-assessment",
      link: "Psych Assessment",
    },
    {
      href: "/stuttering-therapy",
      link: "Stuttering Therapy",
    },
    {
      href: "/voice-therapy",
      link: "Voice Therapy",
    },
    {
      href: "/music-therapy",
      link: "Music Therapy",
    },
    {
      href: "/contact",
      link: "Contact",
    },
  ];

  return (
    <div className="bg-[#0F172A] md:px-16">
      <div className="grid grid-rows-[repeat(4,auto)] border-b border-white/50 px-3-75 py-20 text-[#F8FAFC] md:grid-cols-[1fr_1.375fr] md:grid-rows-2 md:px-0 md:pt-36 md:pb-28-75 [&_.animated-underline]:bg-[#F8FAFC]">
        <div>
          {/* SLB Logo */}
          <Image
            src="/slb-logo.png"
            alt="Speech & Language Builders"
            width={215}
            height={80}
            className="h-auto w-1/2 brightness-0 invert"
          />
          <div className="mt-12 text-sm leading-relaxed opacity-70 max-md:hidden">
            <p>410 Victoria Avenue</p>
            <p>Regina, SK, S4N 0P6, Canada</p>
            <p className="mt-2">(306) 552-7771</p>
          </div>
          <ContactUs className="mt-17-5 hidden w-fit flex-col gap-y-8 text-base max-md:mt-16 md:flex [&>div]:gap-6 md:[&>div]:gap-4" />
        </div>
        <ol className="mt-20 grid grid-flow-col-dense grid-cols-2 grid-rows-5 gap-y-5 overflow-hidden text-xl [line-height:1.1] font-light text-nowrap md:mt-0 md:gap-y-6-5 md:text-30">
          {data.map((eachColData, i) =>
            i === 0 ? (
              <div
                key={"list-item-" + (i + 1)}
                className="underline decoration-[#F8FAFC] decoration-[1px] underline-offset-2"
              >
                {eachColData.link}
              </div>
            ) : (
              <Link href={eachColData.href} key={"list-item" + (i + 1)}>
                <DashedLink
                  key={"list-item-" + (i + 1)}
                  className="w-fit [line-height:1] [&_.animated-underline]:bg-[#F8FAFC]"
                >
                  {eachColData.link}
                </DashedLink>
              </Link>
            ),
          )}
        </ol>
        <ContactUs className="gap-y-8 text-base max-md:mt-16 md:hidden [&>div]:gap-x-5" />
        <StayConnected className="justify-end gap-y-6 text-base [line-height:1] max-md:mt-12 md:col-start-2 md:gap-y-12 [&_div]:gap-x-8 md:[&_div]:gap-x-10 [&_path]:[fill:#F8FAFC]" />
      </div>
      <div className="flex flex-col gap-y-4 bg-[#0F172A] px-3-75 py-7-5 text-xs text-[#F8FAFC] md:flex-row md:justify-between md:pb-10 md:text-base [&_.animated-underline]:h-px [&_.animated-underline]:bg-[#F8FAFC]">
        <div className="md:flex-1">© 2025 Regina Speech and Language Builders Inc. All Rights Reserved</div>
        <Link href="/privacy">
          <DashedLink className="w-fit cursor-pointer">
            Privacy Policy
          </DashedLink>
        </Link>
        <div className="flex flex-1 justify-end">
          <span className="text-[#F8FAFC]/50">410 Victoria Avenue, Regina, SK</span>
        </div>
      </div>
    </div>
  );
}
