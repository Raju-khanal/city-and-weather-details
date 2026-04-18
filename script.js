let input = document.querySelector(".cityname");
let weatherBox = document.querySelector(".weather");
let cityBox = document.querySelector(".city");
let btn = document.querySelector(".search-btn");

const API_KEY = "YOUR_API_KEY";

// get city coordinates
async function getCity(cityName) {
    const response = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${API_KEY}`
    );

    const data = await response.json();
    return data[0];
}

// get weather
async function getWeather(lat, lon) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );

    const data = await response.json();
    return data;
}

// show result
function renderUi(city, temp, desc, humidity) {
    cityBox.innerHTML = city;
    weatherBox.innerHTML = `
    🌡 Temperature: ${temp}°C <br>
    🌥 Weather: ${desc} <br>
    💧 Humidity: ${humidity}%
  `;
}

// main function
async function handleSearch() {
    const cityName = input.value.trim();

    if (cityName === "") {
        alert("Please enter city name");
        return;
    }

    weatherBox.innerHTML = "Loading...";

    const cityData = await getCity(cityName);

    if (!cityData) {
        cityBox.innerHTML = "Not Found";
        weatherBox.innerHTML = "City not found ❌";
        return;
    }

    const weatherData = await getWeather(cityData.lat, cityData.lon);

    renderUi(
        cityData.name,
        weatherData.main.temp,
        weatherData.weather[0].description,
        weatherData.main.humidity
    );
}


btn.addEventListener("click", handleSearch);


input.addEventListener("keypress", (e) => {
    if (key === "Enter") {
        handleSearch();
    }
})