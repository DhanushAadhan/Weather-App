export const getWeatherBg = (condition) => {
  if (!condition) return "from-blue-400 to-blue-600";
  const c = condition.toLowerCase();
  if (c.includes("clear")) return "from-amber-400 to-orange-500";
  if (c.includes("cloud")) return "from-slate-400 to-slate-600";
  if (c.includes("rain") || c.includes("drizzle")) return "from-blue-600 to-blue-900";
  if (c.includes("thunder")) return "from-gray-700 to-gray-900";
  if (c.includes("snow")) return "from-blue-100 to-blue-300";
  if (c.includes("mist") || c.includes("fog") || c.includes("haze")) return "from-gray-300 to-gray-500";
  return "from-blue-400 to-blue-600";
};

export const getWeatherEmoji = (condition) => {
  if (!condition) return "🌤️";
  const c = condition.toLowerCase();
  if (c.includes("clear")) return "☀️";
  if (c.includes("cloud")) return "☁️";
  if (c.includes("rain")) return "🌧️";
  if (c.includes("drizzle")) return "🌦️";
  if (c.includes("thunder")) return "⛈️";
  if (c.includes("snow")) return "❄️";
  if (c.includes("mist") || c.includes("fog") || c.includes("haze")) return "🌫️";
  return "🌤️";
};

export const formatDay = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleDateString("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

export const formatHour = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export const getRecentSearches = () => {
  const data = localStorage.getItem("recentCities");
  return data ? JSON.parse(data) : [];
};

export const saveRecentSearch = (city) => {
  const existing = getRecentSearches();
  const filtered = existing.filter((c) => c.toLowerCase() !== city.toLowerCase());
  const updated = [city, ...filtered].slice(0, 5);
  localStorage.setItem("recentCities", JSON.stringify(updated));
};