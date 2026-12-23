import dynamic from "next/dynamic";

// Solo estos se cargan de inmediato:
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";

const About    = dynamic(() => import("@/components/sections/About"));
const Projects = dynamic(() => import("@/components/sections/Projects"));
const AuditBanner = dynamic(() => import("@/components/sections/AuditBanner"));
const Services = dynamic(() => import("@/components/sections/Services"));
const Process  = dynamic(() => import("@/components/sections/Process"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));
const Faq      = dynamic(() => import("@/components/sections/Faq"));
const BlogPreview = dynamic(() => import("@/components/sections/BlogPreview"));
const Contact  = dynamic(() => import("@/components/sections/Contact"));
const Footer   = dynamic(() => import("@/components/sections/Footer"));

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <AuditBanner />
        <Services />
        <Process />
        <Testimonials />
        <Faq />
        <BlogPreview />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
