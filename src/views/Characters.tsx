"use client";
import { InfiniteText } from "@/components/InfiniteText";
import { useGlobalProvider } from "@/providers/GlobalProvider";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import frierenBau from "@/assets/images/frieren.png";
import fernImage from "@/assets/images/fern.png";
import starkImage from "@/assets/images/stark.png";

const personagens = [
  {
    name: "Frieren",
    img: frierenBau,
    desc: "Frieren é tranquila, mas seu jeito indiferente a torna um mistério para quem está à sua volta. Humanos e elfos enxergam o mundo de formas tão diferentes que nem sempre conseguem entendê-la. Com mais de mil anos de vida, ela perdeu a noção do tempo: acordar cedo não é seu forte, e compreender como os humanos percebem os dias é quase impossível. Mesmo sendo uma maga extremamente poderosa, Frieren tem um talento curioso… sempre acaba se metendo em enrascadas com monstros de baú.",
  },
  {
    name: "Fern",
    img: fernImage,
    desc: "Fern tem uma personalidade madura, fruto da sua educação, e muitas vezes acaba assumindo o papel de “mãe da turma”. Ela está sempre ajudando Frieren com tarefas do dia a dia, como acordá-la porque dorme profundamente, alimentá-la, vesti-la e até limpar suas bagunças. Com Stark, ela age de forma parecida, ficando irritada quando ele fica acordado até tarde, mesmo que eles tenham praticamente a mesma idade. Apesar de toda essa postura maternal, Fern pode se chatear facilmente e agir de forma meio infantil quando as coisas não saem do jeito que ela quer ou quando se sente ofendida. Em casos extremos, ela faz beicinho e ignora completamente a pessoa até que suas demandas sejam atendidas — e às vezes isso é resolvido com comida ou cumprindo suas exigências.",
  },
  {
    name: "Stark",
    img: starkImage,
    desc: "Stark é carismático e gentil, o que faz com que seja muito querido por todos ao seu redor. Os aldeões mais velhos o adoram, e ele é popular entre as crianças, muitas vezes servindo como mentor ou exemplo para elas. Ele se preocupa profundamente com os outros e está disposto a arriscar a própria vida para protegê-los. Frieren confia nele de olhos fechados, já que voluntariamente coloca sua vida nas mãos de Stark desde que o recrutou como vanguarda. Para quem o conhece, como Sena, ele é simplesmente um bom garoto com um coração enorme. Apesar de ser trabalhador e treinar duro como guerreiro sob Eisen, Stark também tem seu lado covarde: tem medo de monstros e às vezes pensa em fugir de batalhas difíceis — algo que ele mesmo despreza. Suas mãos podem tremer de medo antes de enfrentar o perigo, parecido com seu mestre. Mas, quando a situação exige, ele consegue reunir coragem suficiente para lutar, mesmo que isso custe sua própria vida.",
  },
];

export default function Characters() {
  const [isMounted, setIsMounted] = useState(false);
  const { currentWidth } = useGlobalProvider();

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 2 } },
    exit: { opacity: 0, y: -50, transition: { duration: 1 } }, // animação de saída
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return;

  return (
    <div className="relative w-full min-h-screen">
      {/* Texto animado */}
      <InfiniteText text="personagens" />
      {personagens.map((item, index) => {
        const isEven = index % 2 === 0; // true para índices pares
        return (
          <div
            key={index}
            className={`max-w-7xl mx-auto px-6 py-16 relative flex flex-col md:flex-row ${
              isEven ? "md:flex-row" : "md:flex-row-reverse"
            } items-center md:items-start gap-8`}
          >
            {/* Texto principal */}
            <div className="flex-1 relative">
              <motion.h2
                className="text-white text-5xl md:text-8xl font-extrabold z-0 relative uppercase"
                initial={{ opacity: 0, filter: "blur(20px)", y: 100 }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
                transition={{ duration: 1, delay: 0.3 }}
                viewport={{ once: true, amount: 1 }}
              >
                {item.name}
              </motion.h2>

              <motion.p
                className="mt-6 text-white text-base md:text-2xl text-justify max-w-full md:max-w-[600px]"
                initial={{ opacity: 0, filter: "blur(20px)", y: 100 }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
                transition={{ duration: 1, delay: 0.4 }}
                viewport={{ once: true, amount: 0.5 }}
              >
                {item.desc}
              </motion.p>
            </div>

            {/* Imagem */}
            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0, filter: "blur(20px)", y: 100 }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
              transition={{ duration: 1, delay: 1 }}
              viewport={{ once: true, amount: 0 }}
            >
              <Image
                alt={item.name}
                src={item.img}
                width={
                  currentWidth >= 1200 ? 600 : currentWidth >= 768 ? 400 : 300
                }
              />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
