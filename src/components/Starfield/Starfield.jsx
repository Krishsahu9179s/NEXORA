import React, { useEffect, useRef } from "react";
import "./Starfield.css";

const STAR_COUNT = 320;
const MOUSE_RADIUS = 140;

const Starfield = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let animationId;

    const mouse = {
      x: -9999,
      y: -9999,
    };

    let stars = [];

    function createStars() {
      stars = [];

      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,

          baseX: 0,
          baseY: 0,

          radius: Math.random() * 1.6 + 0.2,

          alpha: Math.random() * 0.7 + 0.2,

          twinkle: (Math.random() * 0.02 + 0.003) * (Math.random() > 0.5 ? 1 : -1),

          speed: Math.random() * 0.08 + 0.01,
        });
      }

      stars.forEach((s) => {
        s.baseX = s.x;
        s.baseY = s.y;
      });
    }

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      createStars();
    }

    resize();

    function handleMouseMove(e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }

    function handleMouseLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", resize);

    function animate() {
      ctx.clearRect(0, 0, width, height);

      stars.forEach((star) => {
        star.alpha += star.twinkle;

        if (star.alpha > 1) {
          star.alpha = 1;
          star.twinkle *= -1;
        }

        if (star.alpha < 0.15) {
          star.alpha = 0.15;
          star.twinkle *= -1;
        }

        const dx = star.x - mouse.x;
        const dy = star.y - mouse.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < MOUSE_RADIUS) {
          const force = (MOUSE_RADIUS - distance) / MOUSE_RADIUS;

          star.x += (dx / distance) * force * 2;
          star.y += (dy / distance) * force * 2;
        } else {
          star.x += (star.baseX - star.x) * 0.02;
          star.y += (star.baseY - star.y) * 0.02;
        }

        star.y += star.speed;

        star.baseY += star.speed;

        if (star.baseY > height) {
          star.baseY = 0;
          star.baseX = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" />;
};

export default Starfield;