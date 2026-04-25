function showLoader(show) {
    document.getElementById("loader").style.display = show ? "block" : "none";
}

async function fetchWeather(url) {
    showLoader(true);
    const res = await fetch(url);
    const data = await res.json();
    showLoader(false);
    return data;
}

function displayCurrentWeather(data) {
    const icon = data.weather[0].icon;
    const html = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" />
        <p><strong>${data.weather[0].description}</strong></p>
        <p>🌡 Temp: ${data.main.temp} °C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind: ${data.wind.speed} m/s</p>
    `;
    document.getElementById("currentWeather").innerHTML = html;
}

function displayForecast(data) {
    const forecastDiv = document.getElementById("forecast");
    forecastDiv.innerHTML = "";
    document.getElementById("forecastTitle").innerText = "5-Day Forecast";

    const daily = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    daily.forEach(day => {
        const date = new Date(day.dt_txt).toDateString().slice(0, 10);
        const icon = day.weather[0].icon;

        const el = `
            <div class="forecast-item">
                <p>${date}</p>
                <img src="https://openweathermap.org/img/wn/${icon}.png"/>
                <p>${day.main.temp} °C</p>
            </div>
        `;
        forecastDiv.innerHTML += el;
    });
}

async function getWeatherByCity() {
    const city = document.getElementById("cityInput").value;
    if (!city) return alert("Enter city name");

    const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    const weatherData = await fetchWeather(weatherURL);
    const forecastData = await fetchWeather(forecastURL);

    if (weatherData.cod !== 200) {
        alert("City not found");
        return;
    }

    displayCurrentWeather(weatherData);
    displayForecast(forecastData);
}

function getLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async position => {
            const { latitude, longitude } = position.coords;

            const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
            const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;

            const weatherData = await fetchWeather(weatherURL);
            const forecastData = await fetchWeather(forecastURL);

            displayCurrentWeather(weatherData);
            displayForecast(forecastData);
        });
    } else {
        alert("Geolocation not supported");
    }
}