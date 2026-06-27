import { useEffect, useState } from "react";
import { church } from "../config/church.js";

const images = [
  "/images/hero.jpeg",
  "/images/hero2.jpeg",
  "/images/hero3.jpeg",
  "/images/hero3.jpeg",
  "/images/hero5.jpeg",
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % images.length);
        setFade(true);
      }, 300); // fade out before switching
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">
      
      <div
        style={{
          backgroundImage: `url(${images[index]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh",
          position: "relative",
          transition: "opacity 0.6s ease-in-out",
          opacity: fade ? 1 : 0,
        }}
      >
        <div className="hero-overlay">

          <div className="container text-center text-white">

            <h1 className="display-3 fw-bold">
              {church.name}
            </h1>

            <h2>{church.alias}</h2>

            <p className="lead mt-4">
              "{church.motto}"
            </p>

            <p>{church.scripture}</p>

            <div className="mt-4">

              <a href="/prayer" className="btn btn-warning btn-lg me-3">
                Request Prayer
              </a>

              <a href="/about" className="btn btn-light btn-lg">
                Learn More
              </a>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}