import { describe } from "../utils/weatherCodes";

export default function CurrentWeather({ place, current, temp }) {
  const { Icon, label } = describe(current.weather_code, current.is_day);
  return (
    <header>
      <h1>{place.name}</h1>
      <p>{[place.admin1, place.country].filter(Boolean).join(", ")}</p>
      <div className="hero">
        <span className="temp">{temp(current.temperature_2m)}°</span>
        <span className="cond"><Icon size={72} strokeWidth={1.25} />{label}</span>
      </div>
      <p>Observed {current.time.slice(11)} local time</p>
    </header>
  );
}
