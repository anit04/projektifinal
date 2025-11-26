import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Howl } from "howler";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import Loader from "./components/Loader";
import useDarkMode from "./hooks/useDarkMode";
import { API_KEY } from "./config";
import "./App.css"

// Sounds (put mp3 files in public/sounds/)
const successSound = new Howl({ src: ["/sounds/success.mp3"] });
const errorSound = new Howl({ src: ["/sounds/error.mp3"] });
const loadingSound = new Howl({ src: ["/sounds/loading.mp3"], loop: true, volume: 0.5 });

export default function App() {
  const [theme, setTheme] = useDarkMode("dark");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const setLoadingState = (v) => {
    setLoading(v);
    try {
      if (v) loadingSound.play();
      else loadingSound.stop();
    } catch {}
  };

  const fetchWeather = async (q) => {
    if (!q || !q.trim()) return;
    setError("");
    setLoadingState(true);

    try {
      const urlW = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&units=metric&appid=${API_KEY}`;
      const urlF = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(q)}&units=metric&appid=${API_KEY}`;

      const [rW, rF] = await Promise.all([fetch(urlW), fetch(urlF)]);
      const dW = await rW.json();
      const dF = await rF.json();

      if (dW.cod && dW.cod !== 200) {
        setError(dW.message || "Qyteti nuk u gjet");
        errorSound.play();
        setWeather(null);
        setForecast([]);
        return;
      }

      setWeather(dW);

      // Keep 5 daily forecasts: pick items at 12:00 or every ~8 items
      let daily = [];
      if (dF.list && dF.list.length) {
        daily = dF.list.filter((it) => it.dt_txt && it.dt_txt.includes("12:00:00"));
        if (daily.length < 5) {
          // fallback: take every 8th item
          daily = dF.list.filter((_, i) => i % 8 === 0).slice(0, 5);
        }
        daily = daily.slice(0, 5);
      }

      setForecast(daily);
      successSound.play();
    } catch (e) {
      setError("Gabim i rrjetit");
      errorSound.play();
    } finally {
      setLoadingState(false);
    }
  };

  const fetchByCoords = async (lat, lon) => {
    setError("");
    setLoadingState(true);
    try {
      const urlW = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
      const urlF = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;

      const [rW, rF] = await Promise.all([fetch(urlW), fetch(urlF)]);
      const dW = await rW.json();
      const dF = await rF.json();

      if (dW.cod && dW.cod !== 200) {
        setError("Nuk u gjet moti");
        errorSound.play();
        return;
      }

      setWeather(dW);
      let daily = dF.list.filter((it) => it.dt_txt && it.dt_txt.includes("12:00:00"));
      if (daily.length < 5) daily = dF.list.filter((_, i) => i % 8 === 0).slice(0, 5);
      setForecast(daily);
      successSound.play();
    } catch {
      setError("Gabim me parashikimin");
      errorSound.play();
    } finally {
      setLoadingState(false);
    }
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError("Shfletuesi nuk përkrah geolocation");
      return;
    }
    setError("");
    setLoadingState(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchByCoords(latitude, longitude);
      },
      (err) => {
        setError("Refuzim i vendndodhjes ose gabim");
        errorSound.play();
        setLoadingState(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  return (
    <div className="app-root" role="application">
      <header className="header">
        <div className="brand">
          <div className="logo">W</div>
          <div>
            <div className="title">Weather Pro</div>
            <div className="subtitle">Minimal · Glass · Dark</div>
          </div>
        </div>

        <div className="controls">
          <button
            className="btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="toggle-theme"
            title="Toggle theme"
          >
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>

          <button className="btn btn-ghost" onClick={handleUseLocation} title="Use my location">
            📍 Use my location
          </button>
        </div>
      </header>

      <main>
        <SearchBar onSearch={fetchWeather} onUseLocation={handleUseLocation} />

        <AnimatePresence>
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Loader text="Duke marrë të dhënat..." />
            </motion.div>
          )}
        </AnimatePresence>

        {error && <div style={{ color: "var(--accent)", marginTop: 12 }}>{error}</div>}

        {weather && <WeatherCard weather={weather} />}

        {forecast && forecast.length > 0 && <ForecastList list={forecast} />}

        <footer className="footer">Made with ❤️ — Weather Pro</footer>
      </main>
    </div>
  );
}
