import Hero from "@/views/Hero";
import Gallery from "@/views/Gallery";
import Characters from "@/views/Characters";
import { Header } from "@/components/Header";

export default function Page() {
  return (
    <>
      <Header />
      <Hero />
      <Gallery />
      <Characters />
    </>
  );
}
