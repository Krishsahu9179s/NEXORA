import React from "react";
import "./About.css";

const features = [
  {
    number: "01",
    title: "Human First",
    text: "Designed to feel natural, intuitive and effortless."
  },
  {
    number: "02",
    title: "Private",
    text: "Your conversations stay yours with privacy at the core."
  },
  {
    number: "03",
    title: "Adaptive AI",
    text: "Learns your workflow and becomes more useful over time."
  },
  {
    number: "04",
    title: "Lightning Fast",
    text: "Instant responses powered by modern AI infrastructure."
  }
];

export default function About() {

  return (

    <section className="about-section">

      <div className="about-header">

        <span className="about-badge">
          ABOUT
        </span>

        <h2 className="about-title">

          Beyond <br />

          Artificial Intelligence.

        </h2>

        <p className="about-description">

          NEXORA isn't just another AI assistant.

          It's an intelligent digital companion built to
          enhance creativity, productivity and everyday thinking.

        </p>

      </div>

      <div className="about-grid">

        {features.map((item) => (

          <div
            className="about-card"
            key={item.number}
          >

            <span className="card-number">

              {item.number}

            </span>

            <h3>

              {item.title}

            </h3>

            <p>

              {item.text}

            </p>

          </div>

        ))}

      </div>

    </section>

  );

}