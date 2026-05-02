import { useState } from "react";
import { saveRecentSearch } from "../utils/helpers";

const API_KEY = "f5fcb6fcd1673738219acbf68ba8c005"; 
const BASE = "https://api.openweathermap.org/data/2.5";

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [hourly, setHourly] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (city) => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);
    setForecast([]);
    setHourly([]);

    try {
      const [weatherRes, forecastRes] = await Promise.all([
        fetch(`${BASE}/weather?q=${city}&appid=${API_KEY}&units=metric`),
        fetch(`${BASE}/forecast?q=${city}&appid=${API_KEY}&units=metric`),
      ]);

      if (!weatherRes.ok) {
        setError("City not found. Please check the spelling and try again.");
        setLoading(false);
        return;
      }

      const weatherData = await weatherRes.json();
      const forecastData = await forecastRes.json();

      setWeather(weatherData);
      saveRecentSearch(weatherData.name);

      // Hourly — next 8 slots (24 hrs)
      const hourlyList = forecastData.list.slice(0, 8).map((item) => ({
        time: item.dt,
        temp: Math.round(item.main.temp),
        condition: item.weather[0].main,
      }));
      setHourly(hourlyList);

      // Daily — one entry per day (filter noon entries)
      const dailyMap = {};
      forecastData.list.forEach((item) => {
        const date = new Date(item.dt * 1000).toLocaleDateString("en-IN");
        if (!dailyMap[date]) {
          dailyMap[date] = {
            dt: item.dt,
            temp_max: item.main.temp_max,
            temp_min: item.main.temp_min,
            condition: item.weather[0].main,
            description: item.weather[0].description,
          };
        } else {
          if (item.main.temp_max > dailyMap[date].temp_max)
            dailyMap[date].temp_max = item.main.temp_max;
          if (item.main.temp_min < dailyMap[date].temp_min)
            dailyMap[date].temp_min = item.main.temp_min;
        }
      });
      setForecast(Object.values(dailyMap).slice(0, 5));
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { weather, forecast, hourly, loading, error, fetchWeather };
};