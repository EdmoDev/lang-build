"use client";

import { useIsMobile } from "@/app/providers";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

export default function Loader() {
  const isMobile = useIsMobile();
  return (
    <AnimatePresence>
      {typeof isMobile !== "boolean" && (
        <motion.div
          initial={{ backgroundColor: "#E2E8F0" }}
          exit={{ backgroundColor: "#0F172A" }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 top-0 z-[999] grid h-screen w-full place-items-center"
        >
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Image
              src="/slb-logo.png"
              alt="Speech & Language Builders"
              width={215}
              height={80}
              className="h-auto w-full max-w-[200px] object-contain"
              priority
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
