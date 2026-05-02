import { getWeatherEmoji } from "../utils/helpers";
import {
  MdWaterDrop,
  MdAir,
  MdVisibility,
  MdThermostat,
  MdCompress,
} from "react-icons/md";

const WeatherCard = ({ weather }) => {
  const emoji = getWeatherEmoji(weather.weather[0].main);

  return (
    <div className="text-white text-center py-6">
      {/* Emoji + Temp */}
      <div className="text-8xl mb-2">{emoji}</div>
      <h1 className="text-7xl font-thin mb-1">
        {Math.round(weather.main.temp)}°
      </h1>
      <p className="text-xl font-medium mb-1 capitalize">
        {weather.weather[0].description}
      </p>
      <p className="text-white/70 text-lg mb-1">
        {weather.name}, {weather.sys.country}
      </p>
      <p className="text-white/60 text-sm mb-8">
        Feels like {Math.round(weather.main.feels_like)}°C
      </p>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
        {[
          {
            icon: <MdWaterDrop size={20} />,
            label: "Humidity",
            value: `${weather.main.humidity}%`,
          },
          {
            icon: <MdAir size={20} />,
            label: "Wind",
            value: `${Math.round(weather.wind.speed * 3.6)} km/h`,
          },
          {
            icon: <MdVisibility size={20} />,
            label: "Visibility",
            value: `${(weather.visibility / 1000).toFixed(1)} km`,
          },
          {
            icon: <MdCompress size={20} />,
            label: "Pressure",
            value: `${weather.main.pressure} hPa`,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center gap-1"
          >
            <div className="text-white/70">{item.icon}</div>
            <p className="text-white font-semibold text-lg">{item.value}</p>
            <p className="text-white/60 text-xs">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherCard;