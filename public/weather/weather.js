
// Plain JavaScript — easy to read and edit.
// Weather codes from Open-Meteo, turned into simple words.
const codes = {0:"Clear sky",1:"Mainly clear",2:"Partly cloudy",3:"Overcast",45:"Fog",48:"Fog",51:"Light drizzle",53:"Drizzle",55:"Drizzle",61:"Light rain",63:"Rain",65:"Heavy rain",71:"Light snow",73:"Snow",75:"Heavy snow",80:"Rain showers",81:"Rain showers",82:"Heavy showers",95:"Thunderstorm"};
const msg = document.getElementById("msg");
// Escape API text before it goes into innerHTML (place names come from
// an outside service, so never trust them as markup).
function esc(value) {
  return String(value).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
const result = document.getElementById("result");

async function showWeather(cityName) {
  msg.textContent = "Searching…";
  result.innerHTML = "";
  try {
    const geoRes = await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(cityName) + "&count=1");
    const geo = await geoRes.json();
    if (!geo.results || !geo.results.length) { msg.textContent = "City not found. Try another spelling."; return; }
    const place = geo.results[0];
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude + "&longitude=" + place.longitude +
      "&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m" +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto";
    const data = await (await fetch(url)).json();
    msg.textContent = "";
    const days = data.daily.time.map(function (date, i) {
      const label = new Date(date + "T12:00").toLocaleDateString("en", { weekday: "short" });
      return '<div class="day"><strong>' + label + '</strong><br>' + (codes[data.daily.weather_code[i]] || "") +
        '<br>' + Math.round(data.daily.temperature_2m_max[i]) + "° / " + Math.round(data.daily.temperature_2m_min[i]) + "°</div>";
    }).join("");
    result.innerHTML =
      '<div class="card"><div class="muted">' + esc(place.name) + ", " + esc(place.country || "") + "</div>" +
      '<div class="temp">' + Math.round(data.current.temperature_2m) + "°C</div>" +
      "<div>" + (codes[data.current.weather_code] || "Weather") + "</div>" +
      '<p class="muted">Humidity ' + Number(data.current.relative_humidity_2m) || 0 + "% · Wind " + Math.round(data.current.wind_speed_10m) + " km/h</p>" +
      '<div class="days">' + days + "</div></div>";
  } catch (e) {
    msg.textContent = "Could not load weather. Check your internet and try again.";
  }
}

document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();
  showWeather(document.getElementById("city").value.trim());
});
showWeather("Lahore");
