async function getWeather() {
    const city = document.getElementById("city").value;
    const resultDiv = document.getElementById("result");

    if (!city) {
        resultDiv.innerHTML = "Wpisz nazwę miasta!";
        return;
    }

    const apiKey = "0b1723316d35fcc65ea1e33a556ddc03";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pl`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Nie znaleziono miasta");
        }

        const data = await response.json();

        resultDiv.innerHTML = `
            <strong>${data.name}</strong><br>
            🌡️ Temperatura: ${data.main.temp}°C<br>
            👀 Odczuwalna: ${data.main.feels_like}°C<br>
            🌤️ Pogoda: ${data.weather[0].description}<br>
            💨 Wiatr: ${data.wind.speed} m/s
        `;
    } catch (error) {
        resultDiv.innerHTML = "Błąd: " + error.message;
    }
}
