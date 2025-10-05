"use client";

import { motion } from "framer-motion";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
});

export function InfiniteText({
  text,
  bg,
  color,
}: {
  text: string;
  bg?: string;
  color?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden whitespace-nowrap py-10 mt-10 text-white ${openSans.className}`}
      style={{
        backgroundColor: bg || "inherit",
      }}
    >
      <motion.div
        className="inline-block"
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 180, // mais alto = mais devagar
        }}
      >
        {Array(20)
          .fill(text)
          .map((word, i) => (
            <span
              key={i}
              className={` uppercase inline-block text-6xl font-extrabold mr-[200px] letter tracking-[20px]`}
              style={{
                color: color || "white",
              }}
            >
              {word}
            </span>
          ))}
      </motion.div>
    </div>
  );
}
