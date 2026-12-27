import { useCallback, useEffect, useRef, useState } from "react";
import { findCity, getWeather } from "../utils/api";

export function useWeather(defaultCity) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const request = useRef(null);

  const load = useCallback(async (getPlace) => {
    request.current?.abort(); // a newer search replaces an older one
    const controller = new AbortController();
    request.current = controller;
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; controller.abort(); }, 10000);
    setLoading(true);
    setError("");
    try {
      const place = await getPlace(controller.signal);
      const result = await getWeather(place, controller.signal);
      if (request.current === controller) setWeather(result);
    } catch (e) {
      if (request.current !== controller) return;
      if (timedOut) setError("The request timed out. Check your connection and try again.");
      else if (e instanceof TypeError) setError("Couldn’t reach the weather service. Check your connection and try again.");
      else setError(e.message);
    } finally {
      clearTimeout(timer);
      if (request.current === controller) setLoading(false);
    }
  }, []);

  useEffect(() => {
    load((signal) => findCity(defaultCity, signal));
    return () => request.current?.abort();
  }, [load, defaultCity]);

  // Refresh the shown city every 10 minutes
  useEffect(() => {
    if (!weather) return;
    const id = setInterval(() => load(async () => weather.place), 600000);
    return () => clearInterval(id);
  }, [weather, load]);

  const searchCity = (q) => {
    if (q.length < 2) return setError("Type at least two letters of a city name.");
    load((signal) => findCity(q, signal));
  };

  return { weather, loading, error, searchCity };
}
