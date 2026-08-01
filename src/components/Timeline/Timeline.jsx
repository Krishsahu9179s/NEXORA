// src/components/Timeline/Timeline.jsx
import React from 'react';
import './Timeline.css';

const Timeline = () => {
  const milestones = [
    { year: "2026", title: "Foundation", description: "Establishing the core neural architecture for next-generation cognition." },
    { year: "2028", title: "Adaptive AI", description: "Introducing real-time environmental learning and personalization." },
    { year: "2030", title: "Autonomous Intelligence", description: "Transitioning to independent goal-setting and execution." },
    { year: "2035", title: "Human + AI Harmony", description: "The ultimate synthesis of biological intuition and synthetic scale." },
  ];

  return (
    <section className="timeline-section">
      <div className="timeline-container">
        <header className="timeline-header">
          <h2 className="timeline-title">Evolution of Intelligence</h2>
          <p className="timeline-subtitle">Every breakthrough begins with a single idea.</p>
        </header>

        <div className="timeline-wrapper">
          <div className="timeline-line"></div>
          
          {milestones.map((item, index) => (
            <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-node">
                <span className="timeline-node-year">{item.year}</span>
              </div>
              <div className="timeline-card">
                <h3 className="timeline-card-title">{item.title}</h3>
                <p className="timeline-card-desc">{item.description}</p>
                <div className="timeline-card-glow"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
