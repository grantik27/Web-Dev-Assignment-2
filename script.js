const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");
const historyList = document.getElementById("historyList");

console.log("Script Loaded - Synchronous Start");

window.addEventListener("DOMContentLoaded", loadHistory);

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "") {
        alert("Please enter a city name.");
        return;
    }
    fetchWeather(city);
});

async function fetchWeather(city) {
    console.log("fetchWeather started");

    try {
        console.log("Before Geocoding fetch");

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
        );

        if (!geoResponse.ok) {
            throw new Error("City not found");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results) {
            throw new Error("Invalid city name");
        }

        const { latitude, longitude, name } = geoData.results[0];

        console.log("Geocoding done. Before Weather fetch");

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );

        const weatherData = await weatherResponse.json();

        console.log("Weather data received");

        displayWeather(name, weatherData.current_weather);
        saveToHistory(name);

    } catch (error) {
        console.error("Error:", error);
        weatherResult.innerHTML = `<p style="color:red;">${error.message}</p>`;
    }

    console.log("fetchWeather ended");
}

function fetchWeatherWithThen(city) {

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("City not found");
            }
            return response.json();
        })
        .then(geoData => {
            const { latitude, longitude, name } = geoData.results[0];

            return fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
            )
                .then(res => res.json())
                .then(weatherData => {
                    displayWeather(name, weatherData.current_weather);
                });
        })
        .catch(error => {
            weatherResult.innerHTML = `<p style="color:red;">${error.message}</p>`;
        });
}

function displayWeather(cityName, weather) {
    weatherResult.innerHTML = `
        <p>City: ${cityName}</p>
        <p>Temperature: ${weather.temperature} °C</p>
        <p>Wind Speed: ${weather.windspeed} km/h</p>
    `;
}

function saveToHistory(city) {
    let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];

    if (!history.includes(city)) {
        history.push(city);
        localStorage.setItem("weatherHistory", JSON.stringify(history));
        loadHistory();
    }
}

function loadHistory() {
    historyList.innerHTML = "";
    let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];

    history.forEach(city => {
        const li = document.createElement("li");
        li.textContent = city;
        li.addEventListener("click", () => fetchWeather(city));
        historyList.appendChild(li);
    });
}

console.log("Script Loaded - Synchronous End");