const errorBox = document.getElementById("errorBox");
const currentSec = document.getElementById("current");
getWeather();

var weatherLocation;
var weatherForecase;
var weatherCurrent;
async function getWeather(location = "Alexandria") {
  try {
    let response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=c8920dceb1f94daab10213511262711&q=${location}&days=3`,
    );
    let data = await response.json();
    weatherCurrent = data.current;
    weatherLocation = data.location;
    weatherForecase = data.forecast.forecastday;
    weatherForecase = console.log(
      weatherCurrent,
      weatherForecase,
      weatherLocation,
    );
    displayCurrent(
      weatherLocation,
      weatherCurrent,
      formatLocalTime(weatherLocation?.localtime),
    );
  } catch (e) {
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
