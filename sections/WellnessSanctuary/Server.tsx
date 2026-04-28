import Image from "next/image";
import { Fragment } from "react";
import WellnessSanctuaryImage from "@/public/WellnessSanctuaryImage.png";
import ResponsiveMaskText from "@/components/Client/ResponsiveMaskTextVariant";
import SectionTitle from "@/components/Server/SectionTitle";
import MaskText from "@/components/Server/MaskText";
import StyledLink from "@/components/Server/StyledLink";
import ResponsiveImage from "@/components/Client/ResponsiveImage";
export default function WellnessSanctuary() {
  const textLines = {
    desktop: [
      <Fragment key="desktop-1">
        Our therapy sessions are
      </Fragment>,
      <Fragment key="desktop-2">individualized to meet the unique</Fragment>,
      <Fragment key="desktop-3">needs of each child.</Fragment>,
    ],
    mobile: [
      <Fragment key="mobile-1">
        Our therapy sessions are
      </Fragment>,
      <Fragment key="mobile-2">individualized to meet the unique</Fragment>,
      <Fragment key="mobile-3">needs of each child.</Fragment>,
    ],
  };

  return (
    <div className="flex flex-col bg-[#1E293B] text-[#F8FAFC] md:grid md:grid-cols-2">
      <ResponsiveImage parallaxAmount={20}>
        <Image
          src={WellnessSanctuaryImage}
          alt="wellness-sanctuary-image"
          className="h-auto w-full"
        />
      </ResponsiveImage>
      <div className="flex flex-col justify-center px-3-75 py-40 md:py-0">
        <div className="flex flex-col gap-12 md:ml-36 md:w-fit md:gap-16">
          <SectionTitle>Children's Program</SectionTitle>
          <ResponsiveMaskText
            {...textLines}
            className="text-24 [line-height:1] md:text-40"
          />
          <MaskText
            lines={[
              <>Goals are thoughtfully developed based on</>,
              <>your child's strengths and areas of need</>,
              <>and are adjusted over time to reflect</>,
              <>their progress. We use engaging, interest-based</>,
              <>activities to promote motivation.</>,
            ]}
            className="text-lg [line-height:1.3] font-normal"
          />
          <StyledLink href="/childrens-speech-therapy">
            Learn More
          </StyledLink>
        </div>
      </div>
    </div>
  );
}
