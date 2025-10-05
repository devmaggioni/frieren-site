"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaArrowDown } from "react-icons/fa";

import { FrierenTitle } from "@/components/FrierenTitle";
import { FrierenImage } from "@/components/FrierenImage";
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false });

  return (
    <>
      <div className="h-[100dvh]">
        {/* Hero Section */}
        <section
          className="relative h-[100dvh] w-screen overflow-hidden bg-[var(--bg-light)]"
          ref={ref}
        >
          <div className="flex flex-col items-center justify-center h-full p-12">
            {inView && (
              <>
                <FrierenTitle color="white" />
                <FrierenTitle color="white" z={1} transparent stroke />
              </>
            )}
          </div>

          <div ref={ref} className="flex justify-center mt-10">
            {inView && <FrierenImage />}
          </div>

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 0.8,
            }}
            transition={{ duration: 3, delay: 3 }}
          >
            <p className=" lg:text-2xl lg:bottom-20 lg:left-20 bottom-10 left-10 absolute  flex items-center text-1xl  text-[rgba(255,255,225,.4)] blur-[1.5px] brightness-150">
              role para baixo <FaArrowDown className="ml-4" />
            </p>
          </motion.div>
        </section>
      </div>
    </>
  );
}
