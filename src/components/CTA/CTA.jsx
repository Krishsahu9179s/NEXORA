import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CTA.css";
const scrollToHero = () => {
    document
        .getElementById("home")
        ?.scrollIntoView({
            behavior: "smooth"
        });
};

const openGallery = () => {
    document
        .getElementById("gallery")
        ?.scrollIntoView({
            behavior: "smooth"
        });
};

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {

    const sectionRef = useRef(null);
    const [showLaunchModal, setShowLaunchModal] = useState(false);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {

        const ctx = gsap.context(() => {

            gsap.from(".nex-cta-card", {

                opacity: 0,
                y: 80,
                duration: 1,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: ".nex-cta-section",
                    start: "top 80%"
                }

            });

        }, sectionRef);

        return () => ctx.revert();

    }, []);

    return (

        <section
            id="cta"
            className="nex-cta-section"
            ref={sectionRef}
        >

            <div className="nex-cta-card">

                <div className="nex-cta-glow"></div>

                <span className="nex-cta-badge">
                    START TODAY
                </span>

                <h2 className="nex-cta-title">

                    The Future
                    <br />
                    Starts Here.

                </h2>

                <p className="nex-cta-description">

                    Experience a new generation of AI designed
                    with intelligence, simplicity and premium
                    interaction.

                </p>

                <div className="nex-cta-buttons">

    <button
    className="nex-cta-primary"
    onClick={() => setShowLaunchModal(true)}
>

    Get Started

</button>

    <button
    className="nex-cta-secondary"
    onClick={openGallery}
>

    Watch Demo

</button>

</div>

            </div>{showLaunchModal && (

<div
    className="nex-launch-overlay"
    onClick={() => setShowLaunchModal(false)}
>

    <div
        className="nex-launch-modal"
        onClick={(e) => e.stopPropagation()}
    >

        <span className="nex-launch-badge">

            NEXORA

        </span>

        <h2>

            The Future
            <br />
            Starts Soon.

        </h2>

        <p>

            NEXORA ONE is currently in development.

            <br />

            We're crafting a premium AI experience designed
            for the future.

        </p>

        <div className="nex-launch-buttons">

            <button
                className="nex-launch-primary"
                onClick={() => {

                    setShowToast(true);

setShowLaunchModal(false);

setTimeout(() => {

    setShowToast(false);

}, 3000);

                    setShowLaunchModal(false);

                }}
            >

                Notify Me

            </button>

            <button
                className="nex-launch-secondary"
                onClick={() => setShowLaunchModal(false)}
            >

                Maybe Later

            </button>

        </div>

        <span className="nex-launch-footer">

            Launching Soon • 2026

        </span>

    </div>

</div>

)}
{showToast && (

<div className="nex-toast">

    <div className="nex-toast-icon">

        ✓

    </div>

    <div>

        <strong>

            Thanks for your interest!

        </strong>

        <p>

            We'll notify you when NEXORA launches.

        </p>

    </div>

</div>

)}

        </section>
        

    );

}
