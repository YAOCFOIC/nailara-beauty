import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { InstagramSection } from "./components/InstagramSection";
import { Marquee } from "./components/Marquee";
import { Portfolio } from "./components/Portfolio";
import { Services } from "./components/Services";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-ink focus:px-5 focus:py-3 focus:font-sans focus:text-[10px] focus:uppercase focus:tracking-[0.2em] focus:text-ivory"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Portfolio />
        <InstagramSection />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
