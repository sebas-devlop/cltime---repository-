import { formatTemperature, formatWind, formatLocalTime, getCityLabel } from "../utils/formatters.js";
import { getWeatherDescription, getWeatherSymbol } from "../utils/weatherCodes.js";
import { getUvInfo } from "../utils/uv.js";

const byId = id => document.getElementById(id);

export function showMessage(message = "", type = "") {
  const node = byId("search-message");
  node.textContent = message;
  node.className = `message ${type}`.trim();
}

export function setLoading(isLoading) {
  const button = byId("search-button");
  button.disabled = isLoading;
  button.innerHTML = isLoading ? "Buscando…" : 'Buscar <span aria-hidden="true">→</span>';
  byId("city-input").disabled = isLoading;
}

export function renderCityResults(cities, onSelect) {
  const container = byId("city-results");
  const list = byId("city-results-list");
  list.replaceChildren();
  if (!cities.length) {
    container.hidden = true;
    return;
  }
  cities.forEach(city => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "result-button";
    const name = document.createElement("strong");
    name.textContent = city.name;
    const detail = document.createElement("span");
    detail.textContent = [city.admin1, city.country].filter(Boolean).join(", ") || "Ubicación";
    button.append(name, detail);
    button.addEventListener("click", () => onSelect(city));
    list.append(button);
  });
  container.hidden = false;
}

export function hideCityResults() {
  byId("city-results").hidden = true;
}

export function renderWeather(city, weather, unit) {
  const card = byId("weather-card");
  card.classList.remove("empty-state");
  card.innerHTML = `
    <div class="weather-top">
      <div><p class="eyebrow">CONDICIONES ACTUALES</p><h2 class="city-title"></h2><p class="city-location"></p></div>
      <span class="weather-symbol" aria-hidden="true"></span>
    </div>
    <div class="temperature"></div>
    <p class="condition"></p>
    <div class="weather-metrics">
      <div class="metric"><span class="metric-label">Viento</span><span class="metric-value wind-value"></span></div>
      <div class="metric"><span class="metric-label">Sensación térmica</span><span class="metric-value feels-value"></span></div>
      <div class="metric"><span class="metric-label">Humedad relativa</span><span class="metric-value humidity-value"></span></div>
    </div>
    <p class="measurement-time"></p>`;
  card.querySelector(".city-title").textContent = city.name;
  card.querySelector(".city-location").textContent = [city.admin1, city.country].filter(Boolean).join(", ");
  card.querySelector(".weather-symbol").textContent = getWeatherSymbol(weather.weatherCode, weather.isDay);
  card.querySelector(".temperature").textContent = formatTemperature(weather.temperature, unit);
  card.querySelector(".condition").textContent = getWeatherDescription(weather.weatherCode);
  card.querySelector(".wind-value").textContent = formatWind(weather.windSpeed);
  card.querySelector(".feels-value").textContent = formatTemperature(weather.apparentTemperature, unit);
  card.querySelector(".humidity-value").textContent = Number.isFinite(weather.humidity) ? `${weather.humidity}%` : "—";
  card.querySelector(".measurement-time").textContent = `Hora local de la medición: ${formatLocalTime(weather.localTime)} · ${weather.localTime?.split("T")[0] ?? ""}`;
}

export function renderUv(weather) {
  const card = byId("uv-card");
  const score = weather.uvMax;
  const info = getUvInfo(score);
  card.hidden = false;
  byId("uv-score").textContent = Number.isFinite(score) ? (Number.isInteger(score) ? score : score.toFixed(1)) : "—";
  byId("uv-level").textContent = info.level;
  byId("uv-level").style.color = info.color;
  byId("uv-score").style.color = info.color;
  byId("uv-recommendation").textContent = info.recommendation;
  byId("uv-date").textContent = weather.uvDate ? `Fecha local: ${weather.uvDate}` : "";
  byId("uv-track-fill").style.width = Number.isFinite(score) ? `${Math.min(score / 11, 1) * 100}%` : "0%";
  byId("uv-track-fill").style.background = info.color;
}

export function renderHistory(history, onSelect, onDelete) {
  const list = byId("history-list");
  list.replaceChildren();
  byId("history-count").textContent = `${history.length}/5`;
  if (!history.length) {
    const empty = document.createElement("li");
    empty.className = "history-empty";
    empty.textContent = "Todavía no hay búsquedas.";
    list.append(empty);
    return;
  }
  history.forEach(city => {
    const key = `${city.name}|${city.latitude}|${city.longitude}`;
    const item = document.createElement("li");
    item.className = "history-item";
    const select = document.createElement("button");
    select.type = "button";
    select.className = "history-city";
    select.textContent = getCityLabel(city);
    select.title = "Consultar nuevamente";
    select.addEventListener("click", () => onSelect(city));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-history";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Eliminar ${city.name} del historial`);
    remove.title = "Eliminar del historial";
    remove.addEventListener("click", () => onDelete(key));
    item.append(select, remove);
    list.append(item);
  });
}

export function renderUnit(unit) {
  document.querySelectorAll(".unit-button").forEach(button => {
    const active = button.dataset.unit === unit;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
