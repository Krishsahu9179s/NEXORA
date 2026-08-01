import React from "react";
import "./Features.css";

const features = [
  {
    number: "01",
    title: "AI Intelligence",
    text: "Advanced intelligence that understands context, adapts to your workflow and evolves with every interaction."
  },
  {
    number: "02",
    title: "Instant Performance",
    text: "Experience lightning-fast responses powered by modern AI architecture with seamless performance."
  },
  {
    number: "03",
    title: "Privacy First",
    text: "Built with security, transparency and privacy at its core so your data always stays protected."
  }
];

export default function Features() {
  return (
    <section className="features-section" id="features">

      <div className="features-header">

        <span>FEATURES</span>

        <h2>
          Designed for the
          <br />
          Future.
        </h2>

        <p>
          Every interaction feels effortless, intelligent and beautifully
          crafted.
        </p>

      </div>

      <div className="features-grid">

        {features.map((item) => (

          <div className="feature-card" key={item.number}>

            <span className="feature-number">
              {item.number}
            </span>

            <h3>{item.title}</h3>

            <p>{item.text}</p>

          </div>

        ))}

      </div>

    </section>
  );
}