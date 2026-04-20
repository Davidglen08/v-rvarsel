document.getElementById("city-input").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        document.getElementById("showWeather").click();
    }
});
document.getElementById("showWeather").addEventListener("click", function() {


const cityName = document.getElementById("city-input").value;
const apiKey = "d6f589a6f9a9aae332a772b64b7aba5b";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName},&appid=${apiKey}&units=metric`;
fetch(url)
    .then(response => {
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        return response.json();
    })
    .then(data => {
        const cityElem = document.getElementById("city");
        if (cityElem) cityElem.textContent = cityName;

        // konverterer temperaturen fra Kelvin til Celsius og viser den i grensesnittet
        const temperatureElem = document.getElementById("temperature");
        if (temperatureElem && data.main && typeof data.main.temp === "number") {
            temperatureElem.textContent = data.main.temp.toFixed(1) + " °C";
        }
        const descriptionElem = document.getElementById("description");
        if (descriptionElem && data.weather && data.weather[0] && data.weather[0].description) {
            descriptionElem.textContent = data.weather[0].description;
        }
        // konverterer luftfuktigheten til prosent og viser den i grensesnittet
        const humidityElem = document.getElementById("humidity");
        if (humidityElem && data.main && typeof data.main.humidity === "number") {
            humidityElem.textContent = data.main.humidity + " %";
        }
        // konverterer vindhastigheten til meter per sekund og viser den i grensesnittet
        const windSpeedElem = document.getElementById("windSpeed");
        if (windSpeedElem && data.wind && typeof data.wind.speed === "number") {
            windSpeedElem.textContent = data.wind.speed + " m/s";
        }

        const pressureElem = document.getElementById("pressure");
        if (pressureElem && data.main && typeof data.main.pressure === "number") {
            pressureElem.textContent = data.main.pressure;
        }

        const imageElem = document.getElementById("weatherImage");
        if (imageElem && data.weather && data.weather[0] && data.weather[0].icon) {
            const iconCode = data.weather[0].icon;
            imageElem.src = `https://openweathermap.org/img/wn/${iconCode}.png`;
        }
    })
    // håndterer eventuelle feil som oppstår under henting av værdata
    .catch(error => {
        alert("Kunne ikke hente værdata. Vennligst prøv igjen senere.");
        console.error("Error fetching weather data:", error);
    });
});

