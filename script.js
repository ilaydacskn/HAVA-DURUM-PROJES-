const API_KEY = "1P7pbvlMHX8JIR88IF1wAv:4DDAdhnOmIuACkim473NfE";
const weatherContainer = document.getElementById("weatherContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentStart = 0;
let weatherData = [];

async function fetchWeather() {
  try {
    const response = await fetch("https://api.collectapi.com/weather/getWeather?data.lang=tr&data.city=ankara", {
      headers: {
        "authorization": `apikey ${API_KEY}`,
        "content-type": "application/json"
      }
    });
    const data = await response.json();
    weatherData = data.result;
    console.log(weatherData);
    displayWeather();
  } catch (err) {
    console.error("Veri alınamadı", err);
    weatherContainer.innerHTML = "<p class='text-white'>Veri alınırken hata oluştu.</p>";
  }
}

function displayWeather() {
  weatherContainer.innerHTML = "";

  const visibleData = weatherData.slice(currentStart, currentStart + 3);

  visibleData.forEach(day => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-2xl p-4 shadow-lg text-center";

    card.innerHTML = `
      <h2 class="text-xl font-semibold mb-2">${day.day}</h2>
      <img src="${day.icon}" alt="weather icon" class="mx-auto mb-2 w-16 h-16" />
      <p class="text-lg text-gray-700">Durum: ${day.description}</p>
      <p class="text-blue-700">Min: ${day.min}°C</p>
      <p class="text-red-700">Max: ${day.max}°C</p>
    `;

    weatherContainer.appendChild(card);
  });

  prevBtn.disabled = currentStart === 0;
  nextBtn.disabled = currentStart + 3 >= weatherData.length;
}

prevBtn.addEventListener("click", () => {
  if (currentStart > 0) {
    currentStart -= 3;
    displayWeather();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentStart + 3 < weatherData.length) {
    currentStart += 3;
    displayWeather();
  }
});

fetchWeather();
