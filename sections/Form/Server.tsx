import Image from "next/image";
import ParallaxContainer from "@/components/Client/ParallaxContainer";
import Input from "@/components/Server/Input";
import Checkbox from "@/components/Client/Checkbox";
import Form from "next/form";
import Select from "@/components/Server/Select";
import Label from "@/components/Server/Label";
import Link from "next/link";
import * as motion from "motion/react-client";
import NavigateSVG from "@/components/SVGComponents/NavigateSVG";

export default function FormServer() {
  const categories = [
    "Children's Speech Therapy",
    "Adult Speech Therapy",
    "Psychological Assessment",
    "Autism Services",
    "Music Therapy",
    "Voice Therapy",
    "Stuttering Therapy",
  ];

  return (
    <div className="flex flex-col bg-[#E2E8F0] md:grid md:grid-cols-2">
      <ParallaxContainer parallaxAmount={20}>
        <Image
          src="/slb-services/booking.png"
          alt="Book an appointment"
          width={800}
          height={1000}
          className="h-auto w-full"
        />
      </ParallaxContainer>
      <div className="col-start-2 flex flex-col items-center justify-center">
        <Form action={""} className="w-full max-w-102 px-5 py-24 md:p-0">
          <div className="w-full text-xl font-light md:text-30">
            Book an Appointment
          </div>
          <div className="mt-8 mb-10 text-base md:text-lg">
            Take the first step towards building your communication skills.
            Contact us at 410 Victoria Avenue, Regina, SK or call (306) 552-7771.
          </div>
          <div className="flex flex-col gap-4">
            <Label label="Full Name">
              <Input type="text" placeholder="Enter your name" />
            </Label>
            <Label label="Email Address">
              <Input type="email" placeholder="Enter your email address" />
            </Label>
            <Label label="Phone Number">
              <div className="flex -space-x-4 md:-space-x-6">
                <Select options="dial code" />
                <Input type="tel" placeholder="Enter your phone number"></Input>
              </div>
            </Label>
            <Label label="Province">
              <Select options="countries" />
            </Label>
          </div>
          <div className="mt-10 space-y-5 text-sm text-[#0F172A] md:text-base">
            <p>I am interested in learning more about:</p>
            <div className="flex flex-wrap gap-4">
              {categories.map((category) => (
                <Checkbox key={category}>{category}</Checkbox>
              ))}
            </div>
          </div>
          <Checkbox className="mt-8-75" required={true}>
            I agree to the{" "}
            <Link href="/privacy" className="underline-[#0F172A] underline">
              Privacy Policy and Terms
            </Link>
          </Checkbox>
          <motion.button
            type="submit"
            className="mt-14 flex w-full cursor-pointer items-center justify-between px-6 py-5 text-base text-[#F8FAFC] md:text-lg"
            initial={{ backgroundColor: "#0F172A" }}
            whileHover={{ backgroundColor: "#304d3d" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <span>Book Appointment</span>
            <NavigateSVG fill="#F8FAFC" />
          </motion.button>
        </Form>
      </div>
    </div>
  );
}
