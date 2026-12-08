

# CLtime — Dashboard de clima

**Autor:** Juan Sebastian Guzman Chala  
**Número de lista:** 7  
**Requisito adicional:** Índice UV máximo del día, clasificación y recomendación.

## Descripción

Aplicación web frontend para buscar ciudades y consultar sus condiciones meteorológicas actuales mediante las API públicas de Open-Meteo. No requiere cuenta, autenticación ni API Key.

## Estructura

```text
CLtime/
├── index.html
├── styles.css
└── scripts/
    ├── api/
    │   ├── geocoding.js
    │   └── weather.js
    ├── services/
    │   ├── storageService.js
    │   └── weatherService.js
    ├── ui/
    │   └── render.js
    ├── utils/
    │   ├── formatters.js
    │   ├── uv.js
    │   └── weatherCodes.js
    ├── config.js
    └── main.js
```

## Funcionalidades

- Búsqueda de ciudades por nombre mediante geocodificación.
- Selección de ciudad cuando existen varias coincidencias.
- Clima actual, descripción en español, viento y hora local de la ciudad.
- Historial de las últimas cinco ciudades, sin duplicados, con opción de consultar y eliminar.
- Preferencia de temperatura °C / °F persistida en `localStorage`.
- Manejo de errores y datos locales ausentes o dañados.
- Diseño adaptable a escritorio, tablet y móvil.
- **Requisito #7:** índice UV máximo del día, nivel de riesgo y recomendación.

## Requisito adicional #7: índice UV

Se solicita a Open-Meteo el campo diario `uv_index_max`. La aplicación clasifica el valor así:

| Índice UV | Nivel    |
| --------: | -------- |
|       0–2 | Bajo     |
|       3–5 | Moderado |
|       6–7 | Alto     |
|      8–10 | Muy alto |
|  11 o más | Extremo  |

La recomendación cambia según el nivel. El dato diario se solicita con `timezone=auto`, para respetar la fecha local de la ciudad consultada.

## API utilizada

- Geocodificación: `https://geocoding-api.open-meteo.com/v1/search`
- Pronóstico: `https://api.open-meteo.com/v1/forecast`
- Documentación: https://open-meteo.com/en/docs

## Tecnologías

HTML5, CSS3 (Grid/Flexbox), JavaScript moderno, módulos ES, Fetch API, async/await, try/catch y localStorage.

No se utilizan frameworks CSS ni servicios que requieran API Key.
