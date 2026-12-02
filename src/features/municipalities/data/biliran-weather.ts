import type { BiliranForecast, BiliranWeatherLabels } from "@/features/municipalities/types";

// Naval town center. A reference point, not a province-wide average.
export const WEATHER_POINT: [number, number] = [11.5629, 124.3972];
export const BILIRAN_BOUNDS: [[number, number], [number, number]] = [
  [11.44, 124.23],
  [11.87, 124.65],
];
export const WEATHER_URL = `https://api.open-meteo.com/v1/forecast?latitude=${WEATHER_POINT[0]}&longitude=${WEATHER_POINT[1]}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FManila&forecast_days=5&temperature_unit=celsius&wind_speed_unit=kmh`;

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error("Invalid forecast");
  return value as Record<string, unknown>;
}
function number(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}
function dailyValue(daily: Record<string, unknown>, key: string, index: number) {
  const values = daily[key];
  return number(Array.isArray(values) ? values[index] : null);
}
export function parseForecast(value: unknown): BiliranForecast {
  const data = record(value);
  const current = record(data.current);
  const daily = record(data.daily);
  if (
    typeof current.time !== "string" ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(current.time) ||
    !Array.isArray(daily.time) ||
    daily.time.length < 5
  )
    throw new Error("Incomplete forecast");
  const time = current.time;
  // Never present an old response as current weather.
  if (Math.abs(Date.now() - Date.parse(`${time}+08:00`)) > 3 * 60 * 60 * 1000)
    throw new Error("Outdated forecast");
  return {
    time,
    temperature: number(current.temperature_2m),
    feelsLike: number(current.apparent_temperature),
    humidity: number(current.relative_humidity_2m),
    wind: number(current.wind_speed_10m),
    code: number(current.weather_code),
    days: daily.time.slice(0, 5).map((date, index) => {
      if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date))
        throw new Error("Invalid forecast date");
      return {
        date,
        high: dailyValue(daily, "temperature_2m_max", index),
        low: dailyValue(daily, "temperature_2m_min", index),
        rain: dailyValue(daily, "precipitation_probability_max", index),
        code: dailyValue(daily, "weather_code", index),
      };
    }),
  };
}
export function weatherCondition(code: number | null): keyof BiliranWeatherLabels["conditions"] {
  if (code === 0) return "clear";
  if (code === 1) return "mainlyClear";
  if (code === 2) return "partlyCloudy";
  if (code === 3) return "overcast";
  if (code === 45 || code === 48) return "fog";
  if (code !== null && [51, 53, 55, 56, 57].includes(code)) return "drizzle";
  if (code === 61 || code === 63) return "rain";
  if (code === 65) return "heavyRain";
  if (code === 66 || code === 67) return "freezingRain";
  if (code !== null && [71, 73, 75, 77, 85, 86].includes(code)) return "snow";
  if (code === 80 || code === 81) return "showers";
  if (code === 82) return "heavyShowers";
  if (code !== null && [95, 96, 97, 99].includes(code)) return "thunderstorm";
  return "unknown";
}
