import { Sun, Moon, Cloud, CloudSun, CloudMoon, CloudFog, CloudDrizzle, CloudRain, CloudSnow, CloudLightning } from "lucide-react";

// WMO weather codes -> label, icon, sky theme
export function describe(code, isDay = 1) {
  if (code === 0) return { label: isDay ? "Sunny" : "Clear", Icon: isDay ? Sun : Moon, sky: isDay ? "sunny" : "night" };
  if (code <= 2) return { label: "Partly cloudy", Icon: isDay ? CloudSun : CloudMoon, sky: isDay ? "sunny" : "night" };
  if (code === 3) return { label: "Overcast", Icon: Cloud, sky: "overcast" };
  if (code <= 48) return { label: "Fog", Icon: CloudFog, sky: "overcast" };
  if (code <= 57) return { label: "Drizzle", Icon: CloudDrizzle, sky: "rain" };
  if (code <= 67 || (code >= 80 && code <= 82)) return { label: "Rainy", Icon: CloudRain, sky: "rain" };
  if (code <= 77 || code === 85 || code === 86) return { label: "Snow", Icon: CloudSnow, sky: "overcast" };
  return { label: "Thunderstorm", Icon: CloudLightning, sky: "rain" };
}

