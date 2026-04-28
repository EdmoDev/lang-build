import { Fragment } from "react";
import ResponsiveMaskTextVariant from "@/components/Client/ResponsiveMaskTextVariant";
import ResponsiveMarquee from "@/components/Client/ResponsiveMarquee";
import SustainableRetreatClient from "@/components/Client/SustainableRetreatClient";

export default function SustainableRetreat() {
  return (
    <div className="bg-[#1E293B] py-36 text-[#F8FAFC] md:py-60">
      <ResponsiveMarquee
        animationConfig={{
          mobile: {
            max: "-887px",
            speed: 50,
          },
          desktop: {
            max: "-88.7%",
            speed: 5,
          },
        }}
      >
        {"Our Services • Speech Therapy • Autism Services • Our Services • Speech Therapy • Autism Services • "}
      </ResponsiveMarquee>

      <div className="mt-18 flex flex-col gap-y-14 px-8-25 md:mt-26 md:grid md:grid-cols-3 md:grid-rows-[auto_auto] md:gap-y-24 md:px-16">
        <div className="flex flex-col gap-14 md:col-span-2 md:col-start-2 md:flex-row">
          <ResponsiveMaskTextVariant
            desktop={[
              <Fragment key="d-0">
                We strongly believe, and research supports,
              </Fragment>,
              <Fragment key="d-1">
                that parents play a vital role in their
              </Fragment>,
              <Fragment key="d-2">
                child&apos;s progress. Children make faster,
              </Fragment>,
              <Fragment key="d-3">
                more meaningful gains when families are
              </Fragment>,
              <Fragment key="d-4">
                actively involved and continue practicing
              </Fragment>,
              <Fragment key="d-5">
                skills between sessions.
              </Fragment>,
            ]}
            mobile={[
              <Fragment key="m-0">
                We strongly believe, and research
              </Fragment>,
              <Fragment key="m-1">
                supports, that parents play a vital
              </Fragment>,
              <Fragment key="m-2">
                role in their child&apos;s progress.
              </Fragment>,
              <Fragment key="m-3">
                Children make faster, more meaningful
              </Fragment>,
              <Fragment key="m-4">
                gains when families are actively
              </Fragment>,
              <Fragment key="m-5">involved and continue practicing</Fragment>,
              <Fragment key="m-6">skills between sessions.</Fragment>,
            ]}
            className="text-base [line-height:1.33] md:text-lg"
          />

          <ResponsiveMaskTextVariant
            desktop={[
              <Fragment key="d2-0">
                We partner with you — providing guidance,
              </Fragment>,
              <Fragment key="d2-1">
                support, and strategies so you feel
              </Fragment>,
              <Fragment key="d2-2">
                confident helping your child at home.
              </Fragment>,
              <Fragment key="d2-3">
                Together, we are all Speech and
              </Fragment>,
              <Fragment key="d2-4">Language Builders.</Fragment>,
            ]}
            mobile={[
              <Fragment key="m2-0">
                We partner with you — providing
              </Fragment>,
              <Fragment key="m2-1">
                guidance, support, and strategies
              </Fragment>,
              <Fragment key="m2-2">
                so you feel confident helping your
              </Fragment>,
              <Fragment key="m2-3">
                child at home. Together, we are all
              </Fragment>,
              <Fragment key="m2-4">Speech and Language Builders.</Fragment>,
            ]}
            className="text-base [line-height:1.33] md:text-lg"
          />
        </div>
        <SustainableRetreatClient />
      </div>
    </div>
  );
}
