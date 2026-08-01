import React, { useEffect, useRef } from "react";
import "./SpaceBackground.css";

function SpaceBackground() {

  const canvasRef = useRef(null);

  useEffect(() => {

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width;
    let height;
    let animationId;

    const mouse = {
      x: -9999,
      y: -9999,
    };

    let stars = [];

    const STAR_COUNT = 700;

    function resize() {

      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      stars = [];

      for (let i = 0; i < STAR_COUNT; i++) {

        stars.push({

          x: Math.random() * width,
          y: Math.random() * height,

          radius: Math.random() * 1.5 + 0.4,

          alpha: Math.random(),

          twinkle: (Math.random() * 0.02) + 0.003,

          speed: (Math.random() * 0.12) + 0.02,

        });

      }

    }

    resize();

    function handleMouse(e) {

      mouse.x = e.clientX;
      mouse.y = e.clientY;

    }

    window.addEventListener("mousemove", handleMouse);

    function animate() {

      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {

        const dx = star.x - mouse.x;
        const dy = star.y - mouse.y;

        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120 && dist > 0) {

          const force = (120 - dist) / 120;

          star.x += (dx / dist) * force * 2;
          star.y += (dy / dist) * force * 2;

        }

        star.alpha += star.twinkle;

        if (star.alpha >= 1 || star.alpha <= 0.15) {

          star.twinkle *= -1;

        }

        star.y += star.speed;

        if (star.y > height) {

          star.y = 0;
          star.x = Math.random() * width;

        }

        ctx.beginPath();

        ctx.arc(

          star.x,
          star.y,
          star.radius,
          0,
          Math.PI * 2

        );

        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;

        ctx.fill();

      }

      animationId = requestAnimationFrame(animate);

    }

    animate();

    window.addEventListener("resize", resize);

    return () => {

      cancelAnimationFrame(animationId);

      window.removeEventListener("resize", resize);

      window.removeEventListener(
        "mousemove",
        handleMouse
      );

    };

  }, []);

  return (

    <canvas
      ref={canvasRef}
      className="space-background"
    />

  );

}

export default SpaceBackground;