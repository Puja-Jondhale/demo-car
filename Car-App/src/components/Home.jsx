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
    transmission: "Automatic",
    anim: "a1"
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
    transmission: "Manual",
    anim: "a2"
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
    transmission: "Automatic",
    anim: "a3"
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
    transmission: "Single-speed",
    anim: "a4"
  },
  {
    img: "/car-6.avif",
    title: "Circle Beast",
    model: "Orbit GT",
    price: "₹95 Lakh",
    accel: "3.3 sec",
    speed: "290 km/h",
    range: "530 km",
    hp: "510 HP",
    torque: "610 Nm",
    fuel: "Hybrid",
    transmission: "Automatic",
    anim: "a1"
  },
  {
    img: "/car-2.jpg",
    title: "Storm Machine",
    model: "Storm X",
    price: "₹85 Lakh",
    accel: "3.5 sec",
    speed: "270 km/h",
    range: "500 km",
    hp: "480 HP",
    torque: "590 Nm",
    fuel: "Petrol",
    transmission: "Automatic",
    anim: "a2"
  }
];

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="main">
      <section className="hero">

        {slides.map((s, i) => (
          <div
            key={i}
            className={`slide ${s.anim} ${i === index ? "active" : ""}`}
          >
            <img src={s.img} alt="" />

            <div className="content">
              <h1>{s.title}</h1>
              <h2>{s.model}</h2>
              <p className="price">{s.price}</p>

              <div className="specs">
                <div>⚡ {s.accel}</div>
                <div>🏎 {s.speed}</div>
                <div>🔋 {s.range}</div>
                <div>💪 {s.hp}</div>
                <div>🛠 {s.torque}</div>
                <div>⛽ {s.fuel}</div>
                <div>⚙ {s.transmission}</div>
              </div>
            </div>
          </div>
        ))}

      </section>
    </div>
  );
}