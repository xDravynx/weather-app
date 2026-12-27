import { useState } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import Metrics from "./components/Metrics";
import Forecast from "./components/Forecast";
import Status from "./components/Status";
import { useWeather } from "./hooks/useWeather";
import { describe } from "./utils/weatherCodes";

export default function App() {
  const { weather, loading, error, searchCity } = useWeather("London");
  const [unit, setUnit] = useState("C");
  const temp = (c) => Math.round(unit === "C" ? c : (c * 9) / 5 + 32);
  const sky = weather ? describe(weather.current.weather_code, weather.current.is_day).sky : "night";

  return (
    <main className={`wx ${sky}`}>
      <div className="wrap">
        <SearchBar onSearch={searchCity} unit={unit} onToggleUnit={() => setUnit(unit === "C" ? "F" : "C")} />
        <Status loading={loading} error={error} />
        {weather && (
          <div className={loading ? "dim" : ""}>
            <CurrentWeather place={weather.place} current={weather.current} temp={temp} />
            <Metrics current={weather.current} />
            <Forecast daily={weather.daily} temp={temp} />
          </div>
        )}
        <footer>Weather data by <a href="https://open-meteo.com/">Open-Meteo.com</a></footer>
      </div>
    </main>
  );
}
