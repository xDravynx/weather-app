import { describe } from "../utils/weatherCodes";

export default function Forecast({ daily, temp }) {
  const low = Math.min(...daily.temperature_2m_min);
  const span = Math.max(...daily.temperature_2m_max) - low || 1;

  return (
    <>
      <h2>5-day forecast</h2>
      <ul>
        {daily.time.map((date, i) => {
          const { Icon, label } = describe(daily.weather_code[i]);
          const min = daily.temperature_2m_min[i];
          const max = daily.temperature_2m_max[i];
          return (
            <li key={date}>
              <span>{i === 0 ? "Today" : new Date(`${date}T12:00`).toLocaleDateString("en", { weekday: "short" })}</span>
              <Icon size={22} role="img" aria-label={label} />
              <span>{temp(min)}°</span>
              <span className="track">
                <span style={{ left: `${((min - low) / span) * 100}%`, width: `${((max - min) / span) * 100}%` }} />
              </span>
              <span>{temp(max)}°</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
