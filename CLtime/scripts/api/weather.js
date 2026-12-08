import { API } from "../config.js";

export async function fetchWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "precipitation",
      "weather_code",
      "cloud_cover",
      "pressure_msl",
      "wind_speed_10m",
      "wind_direction_10m",
    ].join(","),
    daily: "uv_index_max",
    forecast_days: "1",
    timezone: "auto",
    wind_speed_unit: "kmh",
  });

  const response = await fetch(`${API.forecast}?${params}`);
  if (!response.ok)
    throw new Error("No fue posible obtener el clima. Intenta de nuevo.");

  const data = await response.json();
  if (!data.current)
    throw new Error("La API no devolvió información meteorológica..");
  return data;
}
