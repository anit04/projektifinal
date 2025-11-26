import React from "react";
import { motion } from "framer-motion";

function DayCard({ d }) {
  const icon = d.weather[0].icon;
  const date = new Date(d.dt * 1000);
  const label = date.toLocaleDateString("sq-AL", { weekday: "short", day: "numeric" });
  return (
    <motion.div className="day-card" whileHover={{ scale: 1.04 }}>
      <div className="day-label">{label}</div>
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={d.weather[0].description}
        className="day-icon"
      />
      <div className="day-temp">{Math.round(d.main.temp)}°C</div>
      <div className="day-desc">{d.weather[0].description}</div>
    </motion.div>
  );
}

export default function ForecastList({ list = [] }) {
  return (
    <section className="forecast">
      {list.map((d, i) => (
        <DayCard d={d} key={i} />
      ))}
    </section>
  );
}
