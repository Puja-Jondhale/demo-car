import React, { useState, useEffect } from "react";
import "./Home.css";

const slides = [
  { img:"/car-3.jpg", title:"Luxury Redefined", animation:"left", accel:"3.2 sec", speed:"250 km/h", range:"520 km", horsepower:"450 HP", torque:"550 Nm", fuel:"Petrol", transmission:"8-speed Automatic" },
  { img:"/pic-1.avif", title:"Speed & Performance", animation:"up", accel:"2.9 sec", speed:"300 km/h", range:"480 km", horsepower:"600 HP", torque:"650 Nm", fuel:"Petrol", transmission:"7-speed Manual" },
  { img:"/pic-5.avif", title:"Advanced Handling", animation:"right", accel:"3.1 sec", speed:"280 km/h", range:"500 km", horsepower:"480 HP", torque:"570 Nm", fuel:"Hybrid", transmission:"8-speed Automatic" },
  { img:"/pic-7.avif", title:"Luxury Electric", animation:"zoom", accel:"3.6 sec", speed:"260 km/h", range:"600 km", horsepower:"520 HP", torque:"600 Nm", fuel:"Electric", transmission:"Single-speed" },
  { img:"/pic-8.avif", title:"Future Concept", animation:"rotate", accel:"3.4 sec", speed:"270 km/h", range:"650 km", horsepower:"500 HP", torque:"590 Nm", fuel:"Electric", transmission:"Single-speed" }
];

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-container">

      {/* Slides */}
      {slides.map((slide, i) => (
        <img
          key={i}
          src={slide.img}
          alt=""
          className={`slide ${slide.animation} ${i === index ? "active" : ""}`}
        />
      ))}

      {/* Overlay */}
      <div className="overlay-dark"></div>

      {/* Content */}
      <div className="hero-content">
        <h1>{slides[index].title}</h1>

        <div className="hero-specs">
          <div>⚡ {slides[index].accel}</div>
          <div>🏎 {slides[index].speed}</div>
          <div>🔋 {slides[index].range}</div>
          <div>💪 {slides[index].horsepower}</div>
          <div>🛠 {slides[index].torque}</div>
          <div>⛽ {slides[index].fuel}</div>
          <div>⚙ {slides[index].transmission}</div>
        </div>
      </div>

    </div>
  );
}