import NavBar from "@/components/NavBar";
import Hero from "@/components/sections/Hero";
import Masonry from "@/components/sections/Masonry";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Page() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main>
        <Hero />
        <Masonry />
        <Services />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
