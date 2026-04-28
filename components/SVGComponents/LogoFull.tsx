import * as motion from "motion/react-client";
import Image from "next/image";
import { MotionProps } from "motion/react";

type LogoFullProps = MotionProps & {
  className?: string;
};
export default function LogoFull({ className, variants, ...rest }: LogoFullProps) {
  return (
    <motion.div
      className={className}
      variants={variants ? {
        initial: { filter: "brightness(0) invert(1)" },
        animate: { filter: "brightness(1) invert(0)" },
      } : undefined}
      style={{ maxHeight: "40px", display: "flex", alignItems: "center" }}
      {...rest}
    >
      <Image
        src="/slb-logo.png"
        alt="Speech & Language Builders"
        width={215}
        height={175}
        className="h-[36px] w-auto object-contain md:h-[40px]"
      />
    </motion.div>
  );
}
