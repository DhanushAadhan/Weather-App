import { formatDay, getWeatherEmoji } from "../utils/helpers";

const ForecastCard = ({ day }) => {
  return (
    <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center gap-2 min-w-[110px]">
      <p className="text-white/70 text-xs font-medium">{formatDay(day.dt)}</p>
      <span className="text-3xl">{getWeatherEmoji(day.condition)}</span>
      <p className="text-white text-xs capitalize">{day.condition}</p>
      <div className="flex gap-2 text-sm">
        <span className="text-white font-semibold">
          {Math.round(day.temp_max)}°
        </span>
        <span className="text-white/50">
          {Math.round(day.temp_min)}°
        </span>
      </div>
    </div>
  );
};

export default ForecastCard;