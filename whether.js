async function getWeather() {

    const city = document.getElementById("city").value.trim();
    const result = document.getElementById("result");

    if(city === ""){
        result.innerHTML = "<p class='error'>Please enter a city name.</p>";
        return;
    }

    result.innerHTML =
        "<p class='loading'>Loading weather data...</p>";

    try {

        const response = await fetch(
            `https://wttr.in/${city}?format=j1`
        );

        if(!response.ok){
            throw new Error("Weather data not found");
        }

        const data = await response.json();

        const current = data.current_condition[0];

      result.innerHTML = `
    <div class="weather-icon">🌤️</div>
    <h3>${city}</h3>
    <p>🌡️ Temperature: ${current.temp_C}°C</p>
    <p>🤗 Feels Like: ${current.FeelsLikeC}°C</p>
    <p>💧 Humidity: ${current.humidity}%</p>
    <p>☁️ Weather: ${current.weatherDesc[0].value}</p>
`;


    } catch(error) {

        result.innerHTML = `
            <p class="error">
                City not found or unable to fetch weather data.
            </p>
        `;
    }
}
