import React, { useEffect } from "react";
import { gsap } from "gsap";
import SpaceBackground from "./components/SpaceBackground/SpaceBackground";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";

import About from "./components/About/About";
import Features from "./components/Features/Features";
import Experience from "./components/Experience/Experience";
import Gallery from "./components/Gallery/Gallery";

import CTA from "./components/CTA/CTA";
import Footer from "./components/Footer/Footer";

const App = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Future animations
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <SpaceBackground />
      <Navbar />

      <main>
        <Hero />
        <Features />
        <About/>
        <Experience />
        <Gallery />
        <CTA />
        <Footer />
      </main>

      <footer id="footer"></footer>
    </>
  );
};

export default App;