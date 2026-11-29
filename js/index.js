"use strict";
const errorBox = document.getElementById("errorBox");
const currentSec = document.getElementById("current");
const forecastSec = document.getElementById("forecast");
const forecastFullSection = document.getElementById("forecastSection");
const dataMood = document.body;
const MOODS = {
  storm: [1087, 1273, 1276, 1279, 1282],
  snow: [
    1066, 1069, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225,
    1237, 1249, 1252, 1255, 1258, 1261, 1264,
  ],
  rain: [
    1063, 1072, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195,
    1198, 1201, 1240, 1243, 1246,
  ],
  mist: [1030, 1135, 1147],
  cloudy: [1006, 1009],
  clear: [1000, 1003],
};
let searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const searchBox = document.getElementById("searchBox");
const suggestionsList = document.getElementById("suggestions");
const API_KEY = "c8920dceb1f94daab10213511262711";
let suggestTimer;
let suggestController;

(function () {
  getWeather();
})();
searchInput.addEventListener("input", function () {
  if (searchInput.value === "") {
    getWeather();
  } else {
    getWeather(getWeather(searchInput.value));
  }
});
clearBtn.addEventListener("click", function () {
  searchInput.value = "";
  getWeather();
});

// ===== City suggestions (WeatherAPI search endpoint) =====
searchInput.addEventListener("input", function () {
  const query = searchInput.value.trim();
  clearTimeout(suggestTimer);
  if (query.length < 2) {
    closeSuggestions();
    return;
  }
  suggestTimer = setTimeout(function () {
    fetchSuggestions(query);
  }, 300);
});
clearBtn.addEventListener("click", closeSuggestions);
suggestionsList.addEventListener("click", function (e) {
  const btn = e.target.closest(".suggestion");
  if (!btn) return;
  searchInput.value = btn.dataset.name;
  closeSuggestions();
  getWeather(btn.dataset.coords);
});
document.addEventListener("click", function (e) {
  if (!searchBox.contains(e.target)) closeSuggestions();
});

async function fetchSuggestions(query) {
  if (suggestController) suggestController.abort();
  suggestController = new AbortController();
  try {
    let response = await fetch(
      `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${encodeURIComponent(query)}`,
      { signal: suggestController.signal },
    );
    displaySuggestions(await response.json());
  } catch (e) {
    if (e.name !== "AbortError") closeSuggestions();
  }
}

function displaySuggestions(places) {
  if (!Array.isArray(places) || places.length === 0) {
    closeSuggestions();
    return;
  }
  let box = ``;
  for (let i = 0; i < places.length; i++) {
    box += `
    <li role="option">
      <button type="button" class="suggestion" data-name="${places[i].name}" data-coords="${places[i].lat},${places[i].lon}">
        <i class="fa-solid fa-location-dot"></i>
        <span>${places[i].name} <small>${places[i].region ? places[i].region + ", " : ""}${places[i].country}</small></span>
      </button>
    </li>`;
  }
  suggestionsList.innerHTML = box;
  searchBox.classList.add("is-open");
  searchInput.setAttribute("aria-expanded", "true");
}

function closeSuggestions() {
  searchBox.classList.remove("is-open");
  searchInput.setAttribute("aria-expanded", "false");
}

async function getWeather(location = "Alexandria") {
  try {
    errorBox.classList.add("hidden");
    let response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${location}&days=3`,
    );
    let data = await response.json();
    let weatherCurrent = data.current;
    let weatherLocation = data.location;
    let weatherForecase = data.forecast.forecastday;

    forecastFullSection.classList.remove("hidden");
    currentSec.classList.remove("hidden");

    dataMood.setAttribute(
      "data-mood",
      getMood(weatherCurrent.condition.code, weatherCurrent.is_day),
    );
    await displayCurrent(
      weatherLocation,
      weatherCurrent,
      formatLocalTime(weatherLocation?.localtime),
    );
    await displayForecast(weatherForecase);
  } catch (e) {
    forecastFullSection.classList.add("hidden");
    currentSec.classList.add("hidden");
    errorBox.classList.remove("hidden");
  }
}

function displayCurrent(location, current, formatedDate) {
  var box = ``;
  box += `
    <!-- Hero card -->
        <article class="hero glass reveal lg:col-span-3" style="--i: 1">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h1
                class="flex items-center gap-2 text-3xl font-semibold sm:text-4xl"
              >
                <i class="fa-solid fa-location-dot text-lg opacity-70"></i>
                <span id="cityName" class="sk">${location.name}</span>
              </h1>
              <p id="countryName" class="sk mt-1 opacity-70">${location.country}</p>
            </div>
            <p id="localTime" class="chip sk">
              <i class="fa-regular fa-clock"></i> ${formatedDate}
            </p>
          </div>

          <div class="mt-6 flex flex-wrap items-center justify-between gap-6">
            <div>
              <p class="temp-now">
                <span id="tempNow" class="sk">${current.temp_c}</span><sup>° C</sup>
              </p>
              <p id="conditionText" class="sk mt-2 text-xl font-medium">
                ${current.condition.text}
              </p>
              <p class="mt-1 opacity-70">
                Feels like
                <span id="feelsLike" class="font-semibold">${current.feelslike_c} °C</span>
              </p>
            </div>

            <div class="icon-stage">
              <span class="orb"></span>
              <img
                id="conditionIcon"
                class="float-icon"
                src="${current.condition.icon}"
                alt="Light drizzle"
                width="64"
                height="64"
              />
            </div>
          </div>

          <div class="mt-6 flex flex-wrap gap-3">
            <span class="chip"
              ><i class="fa-solid fa-umbrella"></i>
              <span id="rainChance">${current.chance_of_rain}%</span> chance of rain</span
            >
          </div>
        </article>

        <!-- Stat tiles -->
        <div class="grid grid-cols-2 gap-4 lg:col-span-2">
          <article class="tile glass reveal" style="--i: 2">
            <p class="tile-label">
              <i class="fa-solid fa-droplet"></i> Humidity
            </p>
            <p class="tile-value"><span id="humidity">${current.humidity}</span>%</p>
            <div class="meter" style="--v: ${current.humidity}%"><span></span></div>
          </article>

          <article class="tile glass reveal" style="--i: 3">
            <p class="tile-label"><i class="fa-solid fa-wind"></i> Wind</p>
            <p class="tile-value">
              <span id="windSpeed">${current.wind_kph}</span><small> km/h</small>
            </p>
            <p class="tile-note">
              <i
                id="windArrow"
                class="fa-solid fa-location-arrow wind-arrow"
                style="--deg: ${current.wind_degree}deg"
              ></i>
              <span id="windDir">${current.wind_dir}</span>
            </p>
          </article>

          <article class="tile glass reveal" style="--i: 4">
            <p class="tile-label">
              <i class="fa-solid fa-gauge-high"></i> Pressure
            </p>
            <p class="tile-value">
              <span id="pressure">${current.pressure_mb}</span><small> mb</small>
            </p>
            <p class="tile-note">Steady</p>
          </article>

          <article class="tile glass reveal" style="--i: 5">
            <p class="tile-label"><i class="fa-solid fa-eye"></i> Visibility</p>
            <p class="tile-value">
              <span id="visibility">${current.vis_km}</span><small> km</small>
            </p>
            <p class="tile-note">Reduced</p>
          </article>

          <article class="tile glass reveal" style="--i: 6">
            <p class="tile-label"><i class="fa-solid fa-sun"></i> UV index</p>
            <p class="tile-value"><span id="uv">${current.uv}</span></p>
            <p class="tile-note">Low</p>
          </article>

          <article class="tile glass reveal" style="--i: 7">
            <p class="tile-label">
              <i class="fa-solid fa-cloud"></i> Cloud cover
            </p>
            <p class="tile-value"><span id="cloud">${current.cloud}</span>%</p>
            <div class="meter" style="--v: ${current.cloud}%"><span></span></div>
          </article>
        </div>
  `;

  currentSec.innerHTML = box;
}

function formatLocalTime(localtime) {
  if (!localtime || typeof localtime !== "string") {
    return "";
  }

  const normalized = localtime.trim().replace(" ", "T");
  const date = new Date(normalized);

  if (Number.isNaN(date.getTime())) {
    return localtime;
  }

  const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "short" }).format(
    date,
  );
  const dayMonth = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
  }).format(date);
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);

  return `${weekday}, ${dayMonth} · ${time}`;
}

function displayForecast(forecast) {
  let box = ``;
  for (let i = 0; i < forecast.length; i++) {
    box += `
    <article class="day glass reveal is-today" style="--i: 11">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-semibold">${getDayOrToday(forecast[i].date)}</h3>
                <p class="text-sm opacity-70">${formatDayMonth(forecast[i].date)}</p>
              </div>
              <img
                src="${forecast[i].day.condition.icon}"
                alt="${forecast[i].day.condition.text}"
                width="56"
                height="56"
              />
            </div>
            <p class="mt-3 font-medium">${forecast[i].day.condition.text}</p>
            <div class="flex items-center justify-between text-sm">
              <span class="opacity-70">${forecast[i].day.mintemp_c}°</span>
              <span class="font-semibold">${forecast[i].day.maxtemp_c}°</span>
            </div>
            <p class="hour-rain mt-3">
              <i class="fa-solid fa-droplet"></i> ${forecast[i].day.daily_chance_of_rain}% chance of rain
            </p>
          </article>
    `;
  }
  forecastSec.innerHTML = box;
}
function getDayOrToday(dateStr) {
  if (!dateStr || typeof dateStr !== "string") {
    return "";
  }

  const parts = dateStr.trim().split("-");
  if (parts.length !== 3) {
    return "";
  }

  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);

  // Construct as a local calendar date to avoid UTC midnight shifting the day
  const target = new Date(year, month - 1, day);
  if (Number.isNaN(target.getTime())) {
    return "";
  }

  const now = new Date();
  const isToday =
    target.getFullYear() === now.getFullYear() &&
    target.getMonth() === now.getMonth() &&
    target.getDate() === now.getDate();

  if (isToday) {
    return "Today";
  }

  return target.toLocaleDateString("en-US", { weekday: "long" });
}
function formatDayMonth(dateStr) {
  if (!dateStr || typeof dateStr !== "string") {
    return "";
  }

  const parts = dateStr.trim().split("-");
  if (parts.length !== 3) {
    return "";
  }

  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);

  // Local calendar date avoids UTC midnight shifting the day across timezones
  const date = new Date(year, month - 1, day);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
  }).format(date);
}
function getMood(code, isDay) {
  for (const [mood, codes] of Object.entries(MOODS)) {
    if (codes.includes(code)) {
      if (mood === "clear") return isDay ? "clear-day" : "clear-night";
      return mood;
    }
  }
  return isDay ? "clear-day" : "clear-night"; // fallback for unknown codes
}
