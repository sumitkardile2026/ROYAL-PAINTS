import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Services from "./components/Services";
import About from "./components/About";
import Projects from "./components/Projects";
import WhyChooseUs from "./components/WhyChooseUs";
import Process from "./components/Process";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {

useEffect(() => {
  const elements = document.querySelectorAll(
    ".section-heading, .service-card, .about-visual, .about-content, .gallery-card, .why-card, .process-step, .faq-intro, .faq-item, .contact-info, .enquiry-box, .highlight-item"
  );

  elements.forEach((element) => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  elements.forEach((element) => {
    observer.observe(element);
  });

  return () => observer.disconnect();

}, []);

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Highlights />
        <Services />
        <About />
        <Projects />
        <WhyChooseUs />
        <Process />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />

    </>
  );
}

export default App;
