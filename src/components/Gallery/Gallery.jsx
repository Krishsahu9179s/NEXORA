import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Gallery.css";
import gallery1 from "../../assets/gallery/gallery1.jpeg";
import gallery2 from "../../assets/gallery/gallery2.jpeg";
import gallery3 from "../../assets/gallery/gallery3.jpeg";
import gallery4 from "../../assets/gallery/gallery4.jpeg";

gsap.registerPlugin(ScrollTrigger);

const galleryData = [

  {
    title: "AI Interface",
    desc: "Beautiful dashboards crafted for intelligence.",
    image: gallery1
  },

  {
    title: "Spatial AI",
    desc: "Natural interactions with immersive design.",
    image: gallery2
  },

  {
    title: "Future Vision",
    desc: "Minimal aesthetics with premium motion.",
    image: gallery3
  },

  {
    title: "Innovation",
    desc: "Every pixel engineered for tomorrow.",
    image: gallery4
  }

];

export default function Gallery(){

    const sectionRef = useRef(null);
    const [selectedImage, setSelectedImage] = useState(null);
    

    useEffect(()=>{

        const ctx = gsap.context(()=>{

            gsap.from(".nex-gallery-header",{

                opacity:0,
                y:70,
                duration:1,

                scrollTrigger:{
                    trigger:".nex-gallery-header",
                    start:"top 80%"
                }

            });

        },sectionRef);

        return ()=>ctx.revert();
        

    },[]);
    useEffect(() => {

    const handleKeyDown = (e) => {

        if (selectedImage === null) return;

        if (e.key === "Escape") {

            setSelectedImage(null);

        }

        if (e.key === "ArrowRight") {

            setSelectedImage((prev) =>

                prev === galleryData.length - 1 ? 0 : prev + 1

            );

        }

        if (e.key === "ArrowLeft") {

            setSelectedImage((prev) =>

                prev === 0 ? galleryData.length - 1 : prev - 1

            );

        }

    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {

        window.removeEventListener("keydown", handleKeyDown);

    };

}, [selectedImage]);

    return(

<section
id="gallery"
className="nex-gallery-section"
ref={sectionRef}
>

<div className="nex-gallery-header">

<span>

GALLERY

</span>

<h2>

Designed For
The Future

</h2>

<p>

Premium experiences crafted with
glass, motion and intelligence.

</p>

</div>

<div className="nex-gallery-showcase">

    <div className="nex-gallery-showcase-glow"></div>

    <div className="nex-gallery-showcase-content">

        <span className="nex-gallery-chip">
            NEXORA ONE
        </span>

        <h3>
            The Future
            <br />
            Feels Personal.
        </h3>

        <p>
            Designed to blend intelligence,
            elegance and human interaction
            into one seamless experience.
        </p>

        <a href="#cta">

    <button className="nex-gallery-btn">

        Explore

    </button>

</a>

    </div>

</div>

<div className="nex-gallery-grid">

    {galleryData.map((item, index) => (

        <div
    className="nex-gallery-card"
    key={index}
    onClick={() => setSelectedImage(index)}
>

            <div className="nex-gallery-image">

    <img
        src={item.image}
        alt={item.title}
        className="nex-gallery-photo"
    />

    <div className="nex-gallery-image-overlay"></div>

</div>

            <div className="nex-gallery-info">

                <h4>
                    {item.title}
                </h4>

                <p>
                    {item.desc}
                </p>

            </div>

        </div>

    ))}

</div>

{selectedImage !== null && (

<div
    className="nex-gallery-modal"
    onClick={() => setSelectedImage(null)}
>

    <div
        className="nex-gallery-lightbox"
        onClick={(e) => e.stopPropagation()}
    >

        {/* Top Bar */}

        <div className="nex-gallery-topbar">

            <div className="nex-gallery-counter">

                {selectedImage + 1}

                <span>

                    / {galleryData.length}

                </span>

            </div>

            <button
                className="nex-gallery-close"
                onClick={() => setSelectedImage(null)}
            >

                ✕

            </button>

        </div>

        {/* Image */}

        <div className="nex-gallery-image-wrapper">

            <button
                className="nex-gallery-prev"
                onClick={(e)=>{

                    e.stopPropagation();

                    setSelectedImage(

                        selectedImage===0

                        ? galleryData.length-1

                        : selectedImage-1

                    );

                }}
            >

                ‹

            </button>

            <img
                src={galleryData[selectedImage].image}
                alt={galleryData[selectedImage].title}
                className="nex-gallery-modal-image"
                draggable="false"
            />

            <button
                className="nex-gallery-next"
                onClick={(e)=>{

                    e.stopPropagation();

                    setSelectedImage(

                        selectedImage===galleryData.length-1

                        ? 0

                        : selectedImage+1

                    );

                }}
            >

                ›

            </button>

        </div>

        {/* Bottom */}

        <div className="nex-gallery-info-bar">

            <span className="nex-gallery-chip">

                NEXORA

            </span>

            <h3>

                {galleryData[selectedImage].title}

            </h3>

            <p>

                {galleryData[selectedImage].desc}

            </p>

        </div>

    </div>

</div>

)}
</section>

);

}