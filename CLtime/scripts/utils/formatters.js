export function formatTemperature(value, unit) {
  if (!Number.isFinite(value)) return "—";
  const converted = unit === "fahrenheit" ? (value * 9 / 5) + 32 : value;
  return `${Math.round(converted)}°${unit === "fahrenheit" ? "F" : "C"}`;
}

export function formatWind(value) {
  return Number.isFinite(value) ? `${value.toLocaleString("es-CO", { maximumFractionDigits: 1 })} km/h` : "—";
}

export function formatLocalTime(dateTime) {
  if (!dateTime) return "Hora no disponible";
  const time = dateTime.includes("T") ? dateTime.split("T")[1] : dateTime;
  return time.slice(0, 5);
}

export function getCityLabel(city) {
  return [city.name, city.admin1, city.country].filter(Boolean).join(", ");
}
