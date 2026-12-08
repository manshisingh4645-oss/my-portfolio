// Get HTML elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const message = document.getElementById("message");

// Check weather condition
function getWeatherInfo(code) {

    const weatherConditions = {
        0: ["Clear Sky", "☀️"],
        1: ["Mainly Clear", "🌤️"],
        2: ["Partly Cloudy", "⛅"],
        3: ["Overcast", "☁️"],
        45: ["Foggy", "🌫️"],
        48: ["Foggy", "🌫️"],
        51: ["Light Drizzle", "🌦️"],
        53: ["Drizzle", "🌦️"],
        55: ["Heavy Drizzle", "🌧️"],
        61: ["Light Rain", "🌦️"],
        63: ["Rainy", "🌧️"],
        65: ["Heavy Rain", "🌧️"],
        71: ["Light Snow", "🌨️"],
        73: ["Snowy", "❄️"],
        75: ["Heavy Snow", "❄️"],
        80: ["Rain Showers", "🌧️"],
        81: ["Rain Showers", "🌧️"],
        82: ["Heavy Rain Showers", "⛈️"],
        95: ["Thunderstorm", "⛈️"],
        96: ["Thunderstorm", "⛈️"],
        99: ["Thunderstorm", "⛈️"]
    };

    return weatherConditions[code] || ["Unknown Weather", "🌡️"];
}

// Main function
async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name!";
        return;
    }

    searchBtn.disabled = true;
    message.textContent = "Loading weather...";

    try {

        // Find city coordinates
        const geoURL = 
        "https://geocoding-api.open-meteo.com/v1/search?name=" 
        + encodeURIComponent(city) + "&count=1&language=en&format=json";

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("City search failed!");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found! Try another city.");
        }

        const location = geoData.results[0];

        // Get latitude and longitude
        const lat = location.latitude;
        const lon = location.longitude;

        // Fetch weather data
        const weatherURL =
        "https://api.open-meteo.com/v1/forecast?latitude="
        + lat
        + "&longitude="
        + lon
        + "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m";

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Weather data could not be loaded!");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        if (!current) {
            throw new Error("Weather information is unavailable!");
        }

        // Get weather details
        const result = getWeatherInfo(current.weather_code);

        // Display information
        cityName.textContent = location.name + ", " + location.country;

        temperature.textContent =
        Math.round(current.temperature_2m) + "°C";

        description.textContent = result[0];

        weatherIcon.textContent = result[1];

        humidity.textContent =
        current.relative_humidity_2m + "%";

        wind.textContent =
        current.wind_speed_10m + " km/h";

        message.textContent = "";

    } catch (error) {

        message.textContent = error.message;
        console.error("Weather App Error:", error);

    } finally {

        searchBtn.disabled = false;

    }
}

// Search button
searchBtn.addEventListener("click", getWeather);

// Search using Enter key
cityInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});