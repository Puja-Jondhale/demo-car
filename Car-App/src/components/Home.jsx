import React, { useState, useEffect } from "react";
import "./Home.css";

const slides = [
  {
    img: "/car-8.avif",
    title: "Luxury Redefined",
    price: "₹75 Lakh",
    model: "XR Sport 2025",
    accel: "3.2 sec",
    speed: "250 km/h",
    range: "520 km",
    horsepower: "450 HP",
    torque: "550 Nm",
    fuel: "Petrol",
    transmission: "Automatic",
    animation: "left"
  },
  {
    img: "/car-7.avif",
    title: "Speed & Performance",
    price: "₹1.2 Cr",
    model: "GT Turbo X",
    accel: "2.9 sec",
    speed: "300 km/h",
    range: "480 km",
    horsepower: "600 HP",
    torque: "650 Nm",
    fuel: "Petrol",
    transmission: "Manual",
    animation: "up"
  },
  {
    img: "/pic-5.avif",
    title: "Advanced Handling",
    price: "₹90 Lakh",
    model: "Hybrid Pro",
    accel: "3.1 sec",
    speed: "280 km/h",
    range: "500 km",
    horsepower: "480 HP",
    torque: "570 Nm",
    fuel: "Hybrid",
    transmission: "Automatic",
    animation: "split"
  },
  {
    img: "/pic-7.avif",
    title: "Luxury Electric",
    price: "₹1.5 Cr",
    model: "EV Ultra",
    accel: "3.6 sec",
    speed: "260 km/h",
    range: "600 km",
    horsepower: "520 HP",
    torque: "600 Nm",
    fuel: "Electric",
    transmission: "Single-speed",
    animation: "circle"
  }
];

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const i = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 2500); // Faster rotation
    return () => clearInterval(i);
  }, []);

  const car = slides[index];

  return (
    <div className="main">
      {/* HERO */}
      <section className="hero">
        {slides.map((s, i) => (
          <img
            key={i}
            src={s.img}
            alt={s.title}
            className={`slide ${s.animation} ${i === index ? "active" : ""}`}
          />
        ))}

        <div className="overlay"></div>

        <div className="content">
          <h1>{car.title}</h1>
          <h2>{car.model}</h2>
          <p className="price">{car.price}</p>

          <div className="specs">
            <div>⚡ {car.accel}</div>
            <div>🏎 {car.speed}</div>
            <div>🔋 {car.range}</div>
            <div>💪 {car.horsepower}</div>
            <div>🛠 {car.torque}</div>
            <div>⛽ {car.fuel}</div>
            <div>⚙ {car.transmission}</div>
          </div>
        </div>
      </section>

      {/* EXTRA INFO */}
      <section className="info">
        <h2>Why Choose Our Cars</h2>
        <div className="cards">
          <div className="card">🚀 Ultra Performance</div>
          <div className="card">🔋 Long Range</div>
          <div className="card">🛡 Safety</div>
          <div className="card">🎯 Handling</div>
        </div>
      </section>
    </div>
  );
}