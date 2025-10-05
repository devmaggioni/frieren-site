"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { InfiniteText } from "@/components/InfiniteText";

import f1 from "@/assets/images/f1.webp";
import f2 from "@/assets/images/f2.webp";
import f3 from "@/assets/images/f3.webp";
import f4 from "@/assets/images/f5.webp";
import f5 from "@/assets/images/f4.webp";
import f6 from "@/assets/images/f6.webp";
import f7 from "@/assets/images/f7.webp";
import f8 from "@/assets/images/f8.webp";
import f9 from "@/assets/images/f9.webp";

const images = [f1, f2, f3, f4, f5, f6, f7, f8, f9];

// Variants corretos para TypeScript
const fadeInVariant: Variants = {
  hidden: { opacity: 0, filter: "grayscale(0.8) blur(20px)" },
  visible: (custom: number) => ({
    opacity: 1,
    filter: "grayscale(0) blur(0)",
    transition: {
      delay: custom * 0.2,
      duration: 0.3,
      ease: "easeOut",
    },
  }),
};

function AnimatedImage({
  src,
  alt,
  index,
}: {
  src: any;
  alt: string;
  index: number;
}) {
  return (
    <motion.div
      className="relative w-full h-full overflow-hidden"
      variants={fadeInVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0 }}
      custom={index} // <- aqui passamos o índice para a função
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110"
      />
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <>
      <InfiniteText text="GALERIA" bg="rgba(0,0,0,.3" />
      <section className="lg:px-20 h-screen grid lg:grid-cols-[3fr_2fr_2fr] grid-cols-[2fr_2fr] grid-rows-[2fr_3fr_4fr] gap-1">
        {images.map((img, i) => (
          <AnimatedImage
            key={i}
            src={img}
            alt={`frieren gallery ${i + 1}`}
            index={i}
          />
        ))}
      </section>
    </>
  );
}
