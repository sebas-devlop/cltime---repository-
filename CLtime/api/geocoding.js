import { API } from "../config.js";

export async function searchCities(cityName) {
  const params = new URLSearchParams({
    name: cityName,
    count: "10",
    language: "es",
    format: "json"
  });

  const response = await fetch(`${API.geocoding}?${params}`);
  if (!response.ok) throw new Error("No fue posible buscar ciudades. Intenta de nuevo.");

  const data = await response.json();
  return Array.isArray(data.results) ? data.results : [];
}
