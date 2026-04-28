import ResponsiveMaskText from "@/components/Client/ResponsiveMaskTextVariant";
import SectionTitle from "@/components/Server/SectionTitle";
import StyledLink from "@/components/Server/StyledLink";
import { Fragment } from "react";

export default function ElementisStoryServer() {
  const textLines = {
    mobile: [
      <Fragment key="m-1"> We believe every child</Fragment>,
      <Fragment key="m-2">
        deserves the chance to be <span>heard</span>
      </Fragment>,
      <Fragment key="m-3">
        <span>and understood</span>. Through personalized
      </Fragment>,
      <Fragment key="m-4">support and an expert team, we</Fragment>,
      <Fragment key="m-5">BUILD strong communication skills.</Fragment>,
    ],
    desktop: [
      <Fragment key="d-1">We believe every child deserves</Fragment>,
      <Fragment key="d-2">
        the chance to be <span>heard and understood</span>.
      </Fragment>,
      <Fragment key="d-3">Through personalized support and a caring,</Fragment>,
      <Fragment key="d-4">expert team, we work together to BUILD</Fragment>,
      <Fragment key="d-5">strong communication skills.</Fragment>,
    ],
  };
  return (
    <>
      <SectionTitle className="md:col-span-3">Why Speech &amp; Language Builders?!</SectionTitle>
      <div className="max-md:mt-12 md:col-span-6 md:col-start-6">
        <ResponsiveMaskText
          {...textLines}
          className="text-24 [line-height:1] md:text-40 [&>:first-child]:indent-23"
        />
        <div className="mt-12 flex flex-col gap-1 max-md:mb-16 md:gap-4">
          <StyledLink href="/about">
            Learn More About Us
          </StyledLink>
          <StyledLink href="/our-team">
            Meet Our Team
          </StyledLink>
        </div>
      </div>
    </>
  );
}
