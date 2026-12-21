import Hero from "@/components/Hero";
import Band from "@/components/Band";
import About from "@/components/About";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <div className="pg" aria-hidden="true" />
      <main>
        <Hero />
        <Band />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
