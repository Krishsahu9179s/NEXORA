import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Experience.css";

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  {
    year: "2024",
    title: "The Beginning",
    text: "A vision to create an AI companion that feels more human than software."
  },
  {
    year: "2025",
    title: "Core Intelligence",
    text: "Built around adaptive reasoning, privacy and contextual understanding."
  },
  {
    year: "2026",
    title: "NEXORA ONE",
    text: "The first public experience crafted with premium interaction and design."
  },
  {
    year: "Future",
    title: "Beyond AI",
    text: "A platform that grows with you and becomes an extension of your thinking."
  }
];

export default function Experience() {

  const sectionRef = useRef(null);

  useEffect(() => {

    const ctx = gsap.context(() => {

      gsap.from(".nex-exp-header",{

        opacity:0,
        y:70,
        duration:1,

        scrollTrigger:{
          trigger:".nex-exp-header",
          start:"top 80%"
        }

      });

    },sectionRef);

    return ()=>ctx.revert();

  },[]);

  return(

<section
className="nex-exp-section"
ref={sectionRef}
>

<div className="nex-exp-header">

<span>

EXPERIENCE

</span>

<h2>

Evolution Of
Intelligence

</h2>

<p>

Every milestone represents another step
towards building a truly intelligent future.

</p>

</div>

<div className="nex-exp-timeline">

  {timeline.map((item, index) => (

    <div
      className="nex-exp-item"
      key={index}
    >

      <div className="nex-exp-node">

        <span className="nex-exp-year">
          {item.year}
        </span>

      </div>

      <div className="nex-exp-card">

        <h3>
          {item.title}
        </h3>

        <p>
          {item.text}
        </p>

        <div className="nex-exp-glow"></div>

      </div>

    </div>

  ))}

</div>

</section>

);

}