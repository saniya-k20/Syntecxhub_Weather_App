const apiKey = "89db9257d740c0ede491119dc029ff6b";

// Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const themeToggle = document.getElementById("themeToggle");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weatherIcon");
const errorDiv = document.getElementById("error");

const feelsLike = document.getElementById("feelsLike");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const sunriseEl = document.getElementById("sunrise");
const sunsetEl = document.getElementById("sunset");


// ================= WEATHER =================

async function getWeather(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) throw new Error("City not found");

        const data = await response.json();
        updateUI(data);

    } catch (error) {
        errorDiv.textContent = error.message;
    }
}

async function getWeatherByCoords(lat, lon) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();
        updateUI(data);

    } catch {
        getWeather("Mumbai");
    }
}

function updateUI(data) {

    cityName.textContent = data.name;
    temperature.textContent = `${data.main.temp}°C`;
    description.textContent = data.weather[0].description;
    humidity.textContent = `Humidity ${data.main.humidity}%`;

    feelsLike.textContent = `Feels like ${data.main.feels_like}°C`;
    windSpeed.textContent = `Wind ${data.wind.speed} m/s`;
    pressure.textContent = `Pressure ${data.main.pressure} hPa`;
    visibility.textContent = `Visibility ${data.visibility / 1000} km`;

    const sunriseTime = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
    const sunsetTime = new Date(data.sys.sunset * 1000).toLocaleTimeString();

    sunriseEl.textContent = `Sunrise ${sunriseTime}`;
    sunsetEl.textContent = `Sunset ${sunsetTime}`;

    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    changeBackground(data.weather[0].main);
}


// ===== CLEAN BACKGROUND SYSTEM =====
function changeBackground(condition) {

    // Remove old weather classes
    document.body.classList.remove("clear", "clouds", "rain", "snow");

    // If dark mode is active, do nothing
    if (document.body.classList.contains("dark")) return;

    switch (condition) {
        case "Clear":
            document.body.classList.add("clear");
            break;
        case "Clouds":
            document.body.classList.add("clouds");
            break;
        case "Rain":
        case "Drizzle":
            document.body.classList.add("rain");
            break;
        case "Snow":
            document.body.classList.add("snow");
            break;
    }
}


// ================= SEARCH =================

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
});

cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getWeather(cityInput.value.trim());
    }
});


// ================= THEME =================

window.addEventListener("DOMContentLoaded", () => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    // Auto detect location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                getWeatherByCoords(
                    position.coords.latitude,
                    position.coords.longitude
                );
            },
            () => getWeather("Mumbai")
        );
    } else {
        getWeather("Mumbai");
    }
});

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem("theme", "dark");
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem("theme", "light");
    }
});
