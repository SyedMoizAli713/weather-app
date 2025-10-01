const apiKey = "14789e326e89b7779c550d9317a5b0f0";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

// Arrow function to fetch weather
const getWeather = async () => {
  const city = cityInput.value.trim();

  // Empty input handling
  if (!city) {
    weatherResult.innerHTML = `<p class="error">⚠️ Please enter a city name</p>`;
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await response.json();

    // Invalid city handling
    if (data.cod !== 200) {
      weatherResult.innerHTML = `<p class="error">❌ City not found</p>`;
      return;
    }

    // Display weather info with icons & extra details
    weatherResult.innerHTML = `
      <div class="weather-card">
        <h2>${data.name}, ${data.sys.country}</h2>
        <div class="weather-main">
          <img src="https://openweathermap.org/img/wn/${
            data.weather[0].icon
          }@2x.png" alt="${data.weather[0].description}">
          <h3>${Math.round(data.main.temp)}°C</h3>
        </div>
        <p>🌡️ Feels like: ${Math.round(data.main.feels_like)}°C</p>
        <p>☁️ Condition: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind: ${data.wind.speed} m/s</p>
      </div>
    `;
  } catch (error) {
    weatherResult.innerHTML = `<p class="error">🚨 Error fetching data</p>`;
  }
};

// Event listener with arrow function
searchBtn.addEventListener("click", () => getWeather());

// Press Enter to search as well
cityInput.addEventListener("keyup", (event) => {
  if (event.key === "Enter") getWeather();
});
