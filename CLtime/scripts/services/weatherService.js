import { fetchWeather } from "../api/weather.js";

export async function getCityWeather(city) {
  return fetchWeather(city.latitude, city.longitude);
}

export function getCurrentWeatherPayload(data) {
  const current = data.current;
  const dailyUv = data.daily?.uv_index_max?.[0];
  return {
    temperature: current.temperature_2m,
    apparentTemperature: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    weatherCode: current.weather_code,
    isDay: current.is_day,
    localTime: current.time,
    uvMax: Number.isFinite(dailyUv) ? dailyUv : null,
    uvDate: data.daily?.time?.[0] ?? null
  };
}
