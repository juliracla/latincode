import { Navbar } from "../components/layout/Navbar";
import { Hero } from "../components/sections/Hero";
import { Services } from "../components/sections/Services";
import { Portfolio } from "../components/sections/Portfolio";
import { Contact } from "../components/sections/Contact";
import { Footer } from "../components/layout/Footer";

export default function Home() {
  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
