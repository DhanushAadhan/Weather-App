import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { formatHour } from "../utils/helpers";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/20 backdrop-blur-sm border border-white/20 rounded-xl px-3 py-2 text-white text-xs">
        <p>{label}</p>
        <p className="font-semibold">{payload[0].value}°C</p>
      </div>
    );
  }
  return null;
};

const HourlyChart = ({ hourly }) => {
  const data = hourly.map((h) => ({
    time: formatHour(h.time),
    temp: h.temp,
  }));

  return (
    <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5">
      <h3 className="text-white/80 text-sm font-semibold mb-4">
        24-Hour Temperature
      </h3>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            dataKey="time"
            tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 10 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            unit="°"
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="white"
            strokeWidth={2}
            dot={{ fill: "white", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HourlyChart;