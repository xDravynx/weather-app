const GEO = "https://geocoding-api.open-meteo.com/v1/search";
const API = "https://api.open-meteo.com/v1/forecast";

async function getJSON(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(res.status === 429 ? "Too many requests. Wait a minute, then try again." : `The weather service returned an error (${res.status}). Try again shortly.`);
  return res.json();
}

// Accepts "Paris" or "Paris, Texas"
export async function findCity(query, signal) {
  const [name, ...rest] = query.split(",").map((s) => s.trim());
  const data = await getJSON(`${GEO}?name=${encodeURIComponent(name)}&count=20&language=en`, signal);
  const region = rest.join(" ").toLowerCase();
  const hit = (data.results || []).find((r) =>
    !region || [r.admin1, r.country, r.country_code].some((v) => v?.toLowerCase() === region)
  );
  if (!hit) throw new Error(`No city found for “${query}”. Check the spelling, or try a nearby larger city.`);
  return hit;
}

export async function getWeather(place, signal) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: "temperature_2m,relative_humidity_2m,wind_speed_10m,pressure_msl,weather_code,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: "5",
  });
  const data = await getJSON(`${API}?${params}`, signal);
  return { place, current: data.current, daily: data.daily };
}

