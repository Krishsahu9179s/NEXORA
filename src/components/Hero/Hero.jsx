import React,
{
    useEffect,
    useRef
}
from "react";
import { gsap } from "gsap";
import "./Hero.css";
import Starfield from "../Starfield/Starfield";


const Hero = () => {
  const heroRef = useRef(null);
  

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".brand-label", {
        opacity: 0,
        y: -40,
        duration: 1,
      });

      gsap.from(".hero-main-title", {
        opacity: 0,
        y: 80,
        duration: 1.2,
        delay: 0.2,
      });

      gsap.from(".hero-tagline", {
        opacity: 0,
        y: 40,
        duration: 1,
        delay: 0.5,
      });

      gsap.from(".hero-description", {
        opacity: 0,
        y: 40,
        duration: 1,
        delay: 0.7,
      });

      gsap.from(".hero-cta-group", {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        delay: 0.9,
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    

    <section
    id="home"
    className="hero-wrapper"
    ref={heroRef}
>

      

      <div className="hero-background-effects">
        <div className="ambient-glow"></div>
        <div className="liquid-glass-panel"></div>
      </div>

      <div className="hero-inner">

        <div className="brand-header">
          <span className="brand-label">NEXORA</span>
        </div>

        <h1 className="hero-main-title">
          NEXORA <span className="title-highlight">ONE</span>
        </h1>

        <p className="hero-tagline">
          The Future Feels Personal.
        </p>

        <p className="hero-description">
          An intelligent AI-powered companion designed for creators,
          innovators and visionaries. Experience a new dimension of
          personalized interaction and seamless productivity.
        </p>

        <div className="hero-cta-group">
          <a href="#features">

    <button className="btn-explore">

        Explore

    </button>

</a>
          <a href="#gallery">

    <button className="btn-watch">

        Watch Experience

    </button>

</a>
        </div>

      </div>

    </section>
    
    
    
  );
  
};

export default Hero;