"use client";

import Image from "next/image";
import fr1 from "@/assets/frieren.png";
import fr2 from "@/assets/frieren2.png";
import { motion } from "framer-motion";
import { useGlobalProvider } from "@/providers/GlobalProvider";

const currentFr = [
  { src: fr1, name: "fr1" },
  { src: fr2, name: "fr2" },
];

const randomIndex = Math.floor(Math.random() * currentFr.length);
const selectedFr = currentFr[randomIndex];

export function FrierenImage() {
  // Escolhe aleatoriamente 0 ou 1 a cada render
  const { currentWidth } = useGlobalProvider();

  function defineCurrentWidthForImage() {
    if (currentWidth > 1000) {
      if (selectedFr.name === "fr1") {
        return 600;
      }
      if (selectedFr.name === "fr2") {
        return 1200;
      }
    }
    return 400;
  }

  return (
    <div
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2`}
      style={{
        width: defineCurrentWidthForImage(),
      }}
    >
      <motion.div
        initial={{ y: 200, opacity: 0, filter: "blur(10px)" }}
        animate={{ y: 0, opacity: 1, filter: "blur(0)" }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 4,
            ease: "easeInOut",
          }}
          style={{ willChange: "transform, opacity" }}
        >
          <Image alt="frieren image" src={selectedFr.src} priority />
        </motion.div>

        <div className="w-100 h-100 bg-white/10 absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />
      </motion.div>
    </div>
  );
}
