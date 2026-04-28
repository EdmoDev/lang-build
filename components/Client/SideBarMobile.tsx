import StyledLink from "@/components/Server/StyledLink";
import * as motion from "motion/react-client";
import NavigateSVG from "@/components/SVGComponents/NavigateSVG";
import ContactUs from "../Server/ContactUs";
import StayConnected from "../Server/StayConnected";
import { AnimatePresence } from "motion/react";
interface LinkItem {
  href: string;
  link: string;
}
export default function SideBarMobile() {
  const links: LinkItem[] = [
    { href: "/", link: "Home" },
    {
      href: "/our-team",
      link: "Our Team",
    },
    { href: "/speech-therapy-services", link: "Speech Therapy" },
    {
      href: "/social-skills",
      link: "Social Skills",
    },
    {
      href: "/autism-services",
      link: "Autism Services",
    },
    {
      href: "/contact",
      link: "Contact Us",
    },
    {
      href: "/book-appointment",
      link: "Book Appointment",
    },
    {
      href: "/faq",
      link: "FAQ",
    },
    { href: "/about", link: "About Us" },
    { href: "/employment", link: "Careers" },
  ];
  return (
    <div className="fixed top-0 z-[30] h-screen w-full overflow-x-hidden">
      <AnimatePresence>
        <motion.div
          variants={{
            initial: { x: "100%" },
            exit: { x: "100%" },
            animate: { x: "0%" },
          }}
          initial="initial"
          animate="animate"
          transition={{
            ease: [0.24, 0.43, 0.15, 0.97],
            duration: 0.8,
          }}
          className="h-screen overflow-y-scroll bg-[#E2E8F0] px-3-75 pt-12000svh"
        >
          <span className="text-sm text-[#0F172A80]">Discover Pages</span>
          <div className="my-3200svh text-[#0F172A]">
            {links.map(({ link, href }, i) => (
              <StyledLink
                className="mb-750svh text-lg font-light"
                key={link}
                href={href}
                underlineColor="#0F172A"
                arrowFill="#0F172A"
                active={i == 0}
              >
                {link}
              </StyledLink>
            ))}
            <motion.button
              className="mt-14 flex w-full cursor-pointer items-center justify-between px-6 py-5 text-lg font-light text-[#F8FAFC]"
              initial={{ backgroundColor: "#0F172A" }}
              whileHover={{ backgroundColor: "#304d3d" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <span>Book Now</span>
              <NavigateSVG fill="#F8FAFC" />
            </motion.button>
          </div>
          <ContactUs className="gap-y-8 text-base text-[#0F172A] max-md:mt-16 md:hidden [&>:first-child]:text-sm [&>:first-child]:text-[#0F172A]/80 [&>div]:gap-x-5" />
          <StayConnected className="mt-4800svh gap-y-6 text-sm [line-height:1] text-[#0F172A]/80 [&_div]:gap-x-8 [&_svg]:h-2400svh [&_svg]:w-auto" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
