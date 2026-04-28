import { Fragment } from "react";
import ResponsiveMaskText from "@/components/Client/ResponsiveMaskTextVariant";
import MaskText from "@/components/Server/MaskText";
import SectionTitle from "@/components/Server/SectionTitle";
import * as motion from "motion/react-client";
import Image from "next/image";
import ResponsiveImage from "@/components/Client/ResponsiveImage";

export default function IntroductionServer() {
  return (
    <div className="grid grid-rows-[auto_auto_auto] gap-y-12 bg-[#0F172A] px-3-75 pt-42-5 pb-35 text-[#F8FAFC] md:grid-cols-[1fr_1.9fr] md:grid-rows-[auto_auto] md:gap-y-32 md:px-15 md:pt-56-25 md:pb-50">
      <motion.div className="mb-2 md:col-span-2 md:col-start-2 md:mb-0">
        <ResponsiveImage parallaxAmount={8}>
          <Image
            src="/slb-services/team-group.jpg"
            alt="Speech Language Builders Team"
            width={1200}
            height={600}
            className="w-full object-cover max-md:aspect-[1.18] md:h-auto"
          />
        </ResponsiveImage>
      </motion.div>

      <SectionTitle className="md:col-start-1 md:row-start-2">
        What We Do
      </SectionTitle>

      <div className="flex flex-col gap-12 md:col-span-2 md:col-start-2 md:gap-20">
        <ResponsiveMaskText
          mobile={[
            <Fragment key="m-1">At Speech &amp; Language</Fragment>,
            <Fragment key="m-2">
              Builders, we provide <span>private</span>
            </Fragment>,
            <Fragment key="m-3">
              <span>speech and language</span> services
            </Fragment>,
            <Fragment key="m-4">for both children and adults,</Fragment>,
            <Fragment key="m-5">as well as psychological</Fragment>,
            <Fragment key="m-6">assessment services.</Fragment>,
          ]}
          desktop={[
            <Fragment key="d-1">
              At Speech &amp; Language Builders, we
            </Fragment>,
            <Fragment key="d-2">
              provide <span>private speech and language</span>
            </Fragment>,
            <Fragment key="d-3">
              services for both children and adults,
            </Fragment>,
            <Fragment key="d-4">
              as well as psychological assessment services.
            </Fragment>,
          ]}
          className="text-24 [line-height:1] md:text-40 [&>:first-child]:indent-23"
        />

        <MaskText
          lines={[
            <Fragment key="l-1">Our therapy sessions are individualized to</Fragment>,
            <Fragment key="l-2">meet the unique needs of each client. We use</Fragment>,
            <Fragment key="l-3">engaging, interest-based activities to promote</Fragment>,
            <Fragment key="l-4">motivation, participation, and meaningful</Fragment>,
            <Fragment key="l-5">skill development — all while having fun.</Fragment>,
          ]}
          className="text-base [line-height:1.3] font-normal md:text-lg"
        />
      </div>
    </div>
  );
}
