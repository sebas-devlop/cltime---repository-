import { searchCities } from "./api/geocoding.js";
import { getCityWeather, getCurrentWeatherPayload } from "./services/weatherService.js";
import { getHistory, saveHistory, removeHistory, getTemperatureUnit, saveTemperatureUnit } from "./services/storageService.js";
import { showMessage, setLoading, renderCityResults, hideCityResults, renderWeather, renderUv, renderHistory, renderUnit } from "./ui/render.js";

let history = getHistory();
let temperatureUnit = getTemperatureUnit();
let lastCity = null;
let lastWeather = null;

function normalizeCity(result) {
  return {
    name: result.name,
    admin1: result.admin1 ?? "",
    country: result.country ?? "",
    latitude: Number(result.latitude),
    longitude: Number(result.longitude),
    countryCode: result.country_code ?? ""
  };
}

function updateHistory() {
  renderHistory(history, loadCity, deleteCity);
}

function deleteCity(key) {
  history = removeHistory(key);
  updateHistory();
}

async function loadCity(city) {
  hideCityResults();
  showMessage("Cargando información del clima…");
  setLoading(true);
  try {
    const rawData = await getCityWeather(city);
    const weather = getCurrentWeatherPayload(rawData);
    lastCity = city;
    lastWeather = weather;
    renderWeather(city, weather, temperatureUnit);
    renderUv(weather);
    history = saveHistory(city);
    updateHistory();
    showMessage("");
  } catch (error) {
    showMessage(error.message || "No fue posible obtener el clima. Intenta de nuevo.", "error");
  } finally {
    setLoading(false);
  }
}

async function handleSearch(event) {
  event.preventDefault();
  const input = document.getElementById("city-input");
  const query = input.value.trim();
  if (query.length < 2) {
    showMessage("Escribe al menos 2 caracteres para buscar.", "error");
    hideCityResults();
    input.focus();
    return;
  }

  setLoading(true);
  showMessage("Buscando ciudades…");
  hideCityResults();
  try {
    const results = await searchCities(query);
    if (!results.length) {
      showMessage("No se encontró ninguna ciudad con ese nombre.", "error");
      return;
    }
    showMessage(results.length > 1 ? "Encontramos varias ubicaciones. Selecciona la correcta." : "Selecciona la ciudad para consultar su clima.");
    renderCityResults(results.map(normalizeCity), loadCity);
  } catch (error) {
    showMessage(error.message || "Ocurrió un error al buscar la ciudad.", "error");
  } finally {
    setLoading(false);
  }
}

document.getElementById("search-form").addEventListener("submit", handleSearch);

document.querySelectorAll(".unit-button").forEach(button => {
  button.addEventListener("click", () => {
    temperatureUnit = saveTemperatureUnit(button.dataset.unit);
    renderUnit(temperatureUnit);
    if (lastCity && lastWeather) renderWeather(lastCity, lastWeather, temperatureUnit);
  });
});

renderUnit(temperatureUnit);
updateHistory();
