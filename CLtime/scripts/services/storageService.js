import { STORAGE_KEYS, MAX_HISTORY } from "../config.js";

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function getHistory() {
  const value = readJson(STORAGE_KEYS.history, []);
  if (!Array.isArray(value)) return [];
  return value.filter(item =>
    item && typeof item.name === "string" &&
    Number.isFinite(Number(item.latitude)) &&
    Number.isFinite(Number(item.longitude))
  ).slice(0, MAX_HISTORY);
}

export function saveHistory(city) {
  const key = `${city.name}|${city.latitude}|${city.longitude}`.toLowerCase();
  const updated = [
    city,
    ...getHistory().filter(item =>
      `${item.name}|${item.latitude}|${item.longitude}`.toLowerCase() !== key
    )
  ].slice(0, MAX_HISTORY);
  try { localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(updated)); } catch { /* El dashboard sigue funcionando sin persistencia. */ }
  return updated;
}

export function removeHistory(cityKey) {
  const updated = getHistory().filter(item =>
    `${item.name}|${item.latitude}|${item.longitude}` !== cityKey
  );
  try { localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(updated)); } catch { /* No interrumpe la interfaz. */ }
  return updated;
}

export function getTemperatureUnit() {
  const value = readJson(STORAGE_KEYS.unit, "celsius");
  return value === "fahrenheit" ? "fahrenheit" : "celsius";
}

export function saveTemperatureUnit(unit) {
  const safeUnit = unit === "fahrenheit" ? "fahrenheit" : "celsius";
  try { localStorage.setItem(STORAGE_KEYS.unit, JSON.stringify(safeUnit)); } catch { /* Preferencia temporal si storage no está disponible. */ }
  return safeUnit;
}
