import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";
import Plans from "@/components/Plans";
import Exparts from "@/components/Exparts";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Contact />
      <WhyUs />
      <Plans />
      <Exparts />
      <Footer />
    </>
  );
}
