import React, { useState, useEffect } from "react";
import "./Home.css";

const slides = [
  {
    img: "/car-8.avif",
    title: "Luxury Redefined",
    model: "XR Sport 2025",
    price: "₹75 Lakh",
    accel: "3.2 sec",
    speed: "250 km/h",
    range: "520 km",
    hp: "450 HP",
    torque: "550 Nm",
    fuel: "Petrol",
    transmission: "Automatic"
  },
  {
    img: "/car-7.avif",
    title: "Speed Beast",
    model: "GT Turbo X",
    price: "₹1.2 Cr",
    accel: "2.9 sec",
    speed: "300 km/h",
    range: "480 km",
    hp: "600 HP",
    torque: "650 Nm",
    fuel: "Petrol",
    transmission: "Manual"
  },
  {
    img: "/pic-5.avif",
    title: "Precision Control",
    model: "Hybrid Pro",
    price: "₹90 Lakh",
    accel: "3.1 sec",
    speed: "280 km/h",
    range: "500 km",
    hp: "480 HP",
    torque: "570 Nm",
    fuel: "Hybrid",
    transmission: "Automatic"
  },
  {
    img: "/pic-7.avif",
    title: "Electric Future",
    model: "EV Ultra",
    price: "₹1.5 Cr",
    accel: "3.6 sec",
    speed: "260 km/h",
    range: "600 km",
    hp: "520 HP",
    torque: "600 Nm",
    fuel: "Electric",
    transmission: "Single-speed"
  },

  /* ✅ NEW CARS ADDED */
  {
    img: "/car-5.avif",
    title: "Power Drive",
    model: "Turbo ZX",
    price: "₹80 Lakh",
    accel: "3.4 sec",
    speed: "270 km/h",
    range: "510 km",
    hp: "470 HP",
    torque: "580 Nm",
    fuel: "Petrol",
    transmission: "Automatic"
  },
  {
    img: "/car-6.avif",
    title: "Dynamic Force",
    model: "Velocity X",
    price: "₹92 Lakh",
    accel: "3.2 sec",
    speed: "285 km/h",
    range: "525 km",
    hp: "500 HP",
    torque: "600 Nm",
    fuel: "Hybrid",
    transmission: "Automatic"
  },
  {
    img: "/pic-3.avif",
    title: "Next Gen Motion",
    model: "Future S",
    price: "₹1.1 Cr",
    accel: "3.0 sec",
    speed: "295 km/h",
    range: "550 km",
    hp: "530 HP",
    torque: "620 Nm",
    fuel: "Electric",
    transmission: "Single-speed"
  }
];

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero">
      <div className="carousel">

        {slides.map((s, i) => {
          const position =
            i === index
              ? "active"
              : i === (index - 1 + slides.length) % slides.length
              ? "left"
              : i === (index + 1) % slides.length
              ? "right"
              : "hidden";

          return (
            <div key={i} className={`card ${position}`}>
              <img src={s.img} alt="" />

              <div className="overlay"></div>

              <div className="content">
                <h1>{s.title}</h1>
                <h2>{s.model}</h2>
                <p className="price">{s.price}</p>

                <div className="specs">
                  <span>⚡ {s.accel}</span>
                  <span>🏎 {s.speed}</span>
                  <span>🔋 {s.range}</span>
                  <span>💪 {s.hp}</span>
                  <span>🛠 {s.torque}</span>
                  <span>⛽ {s.fuel}</span>
                  <span>⚙ {s.transmission}</span>
                </div>
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}