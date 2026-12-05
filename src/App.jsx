import React, { useState } from "react";
import Searchbar from "./components/Searchbar";
import CurrentWeather from "./components/CurrentWeather";
import axios from "axios";
import { useEffect } from "react";

const App = () => {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async (cityName) => {
    setError("");
    setLoading(true);
    try {
      const goRes = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`,
      );
      if (!goRes.data.results || goRes.data.results.length === 0) {
        setError("City not found. Check the spelling and try again.");
        return;
      }

      const { latitude, longitude, name, country } = goRes.data.results[0];
      const forecastRes = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`,
      );
      const current = forecastRes.data.current;

      setWeather({
        city: name,
        country,
        temp: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        wind: current.wind_speed_10m,
        code: current.weather_code,
      });
    } catch (err) {
      setError("Failed to fetch weather. Please try again");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    fetchWeather(city);
    setCity("");
  };

  useEffect(() => {
    fetchWeather("Hyderabad");
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-3xl font-bold tracking-tight">Weather App</h1>
      <Searchbar city={city} setCity={setCity} onSearch={handleSearch} />

      {loading && <p className="text-slate-400">Fetching weather...</p>}
      {error && (
        <p className="text-red-400 bg-red-950/50 border border-red-800 px-4 py-2 rounded-lg">
          {error}
        </p>
      )}
      {!loading && !error && <CurrentWeather weather={weather} />}
    </div>
  );
};

export default App;
