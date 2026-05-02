import { useState } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import ForecastCard from "../components/ForecastCard";
import HourlyChart from "../components/HourlyChart";
import { useWeather } from "../hooks/useWeather";
import { getWeatherBg } from "../utils/helpers";
import { MdLocationOn } from "react-icons/md";

const Dashboard = () => {
  const { weather, forecast, hourly, loading, error, fetchWeather } = useWeather();

  const bg = weather
    ? getWeatherBg(weather.weather[0].main)
    : "from-blue-500 to-indigo-700";

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bg} transition-all duration-700`}>
      <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-white text-2xl font-bold mb-1 flex items-center justify-center gap-2">
            <MdLocationOn size={26} />
            Weather Dashboard
          </h1>
          <p className="text-white/60 text-sm">
            Real-time weather for any city in the world
          </p>
        </div>

        {/* Search */}
        <SearchBar onSearch={fetchWeather} />

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
            <p className="text-white/70 text-sm">Fetching weather data...</p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="bg-red-500/20 border border-red-400/30 rounded-2xl px-5 py-4 text-center">
            <p className="text-white font-medium">😕 {error}</p>
          </div>
        )}

        {/* Default state — no search yet */}
        {!weather && !loading && !error && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <span className="text-8xl">🌍</span>
            <p className="text-white/70 text-center text-sm max-w-xs">
              Search for any city above to see current weather, hourly forecast and 5-day outlook.
            </p>
          </div>
        )}

        {/* Weather Data */}
        {weather && !loading && (
          <>
            {/* Current Weather */}
            <WeatherCard weather={weather} />

            {/* Hourly Chart */}
            {hourly.length > 0 && <HourlyChart hourly={hourly} />}

            {/* 5 Day Forecast */}
            {forecast.length > 0 && (
              <div>
                <h3 className="text-white/80 text-sm font-semibold mb-3 px-1">
                  5-Day Forecast
                </h3>
                <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
                  {forecast.map((day, i) => (
                    <ForecastCard key={i} day={day} />
                  ))}
                </div>
              </div>
            )}

            {/* Footer info */}
            <p className="text-center text-white/40 text-xs pb-4">
              Last updated: {new Date().toLocaleTimeString("en-IN")} · Powered by OpenWeatherMap
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;