import React from "react";
import { motion } from "framer-motion";

export default function WeatherCard({ weather }) {
  const icon = weather.weather?.[0]?.icon;
  return (
    <motion.article
      className="card weather-card"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      aria-live="polite"
    >
      <div className="card-left">
        <img
          src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
          alt={weather.weather?.[0]?.description || "weather"}
          className="weather-icon"
        />
      </div>

      <div className="card-right">
        <h2 className="city">{weather.name}</h2>
        <p className="desc">{weather.weather?.[0]?.description}</p>
        <div className="temp">{Math.round(weather.main.temp)}°C</div>

        <div className="meta-grid">
          <div>💧 {weather.main.humidity}%</div>
          <div>🌬 {weather.wind.speed} m/s</div>
          <div>📈 {weather.main.pressure} hPa</div>
          <div>📍 {weather.coord.lat.toFixed(2)}, {weather.coord.lon.toFixed(2)}</div>
        </div>
      </div>
    </motion.article>
  );
}
