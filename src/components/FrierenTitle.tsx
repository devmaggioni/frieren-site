"use client";
import { motion } from "framer-motion";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
});

const frieren_arr = "FRIEREN".split("");
const getDuration = (n: number) => (n >= 0 && n <= 6 ? 0.6 + n * 0.4 : 0);

export function FrierenTitle({
  color,
  z,
  transparent,
  stroke,
}: {
  color?: string;
  z?: number;
  transparent?: boolean;
  stroke?: boolean;
}) {
  return (
    <div className={`${openSans.className} flex absolute z-[${z || 0}]`}>
      {frieren_arr.map((item, index) => {
        return (
          <motion.span
            className="lg:text-9xl lg:ml-8 text-6xl font-extrabold ml-4"
            style={{
              color: (transparent && "transparent") || color || "",
              WebkitTextStroke: (stroke && "2px rgba(102, 155, 188, .3)") || "",
              zIndex: z || 0,
            }}
            key={index}
            initial={{
              y: -200,
              opacity: 0,
              filter: "blur(10px)",
            }}
            animate={{
              y: 0,
              opacity: 1,
              filter: "blur(0)",
            }}
            transition={{
              duration: getDuration(index) + 0.5,
              delay: 0.3,
            }}
          >
            {item}
          </motion.span>
        );
      })}
    </div>
  );
}
