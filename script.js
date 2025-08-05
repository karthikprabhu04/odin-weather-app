const form = document.getElementById("weatherForm");
const loadingMessage = document.getElementById("loadingMessage");
let searchLocation;

const iconMap = {
  "clear-day": "wi-day-sunny",
  "clear-night": "wi-night-clear",
  "partly-cloudy-day": "wi-day-cloudy",
  "partly-cloudy-night": "wi-night-alt-cloudy",
  "cloudy": "wi-cloudy",
  "rain": "wi-rain",
  "snow": "wi-snow",
  "sleet": "wi-sleet",
  "wind": "wi-strong-wind",
  "fog": "wi-fog",
  "hail": "wi-hail",
  "thunderstorm": "wi-thunderstorm"
};

form.addEventListener("submit", (e) => {
    // Prevent submission and get form data
    e.preventDefault();
    const formdata = new FormData(form);
    searchLocation = formdata.get("weatherSearch");

    // Get weather
    getWeather(searchLocation)

    // Close form
    form.reset();
});

async function getWeather(searchLocation) {
    loadingMessage.style.display = "block";
    
    let data;
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchLocation}?unitGroup=us&key=APWY9Y5R2JXX8TWT959GHZG6Q&contentType=json`, {mode: "cors"});
        if (!response.ok) throw new Error("Network response was not ok")
        
        data = await response.json();
        console.log(data)

        displayData(data);
        displayIcon(data);
    } catch (error) {
        console.error("Error fetching data:", error);
    } finally {
        loadingMessage.style.display = "none";
    }
};

function displayData(data) {
    // Display basic info from data
    document.getElementById("locationData").textContent = data.address;
    document.getElementById("descriptionData").textContent = data.description;
    document.getElementById("humidityData").textContent = data.currentConditions.humidity + "%";
    document.getElementById("windData").textContent = data.currentConditions.windspeed + "mph";
    
    // Display temp with a toggle for °F/°C
    const tempElement = document.getElementById("tempData")
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Show °C";

    const fahrenheitTemp = parseFloat(data.currentConditions.temp);
    const celsiusTemp = ((fahrenheitTemp - 32) * (5 / 9)).toFixed(1);

    let showingFahrenheit = true;

    tempElement.textContent = `${fahrenheitTemp}°F`;

    toggleBtn.addEventListener("click", () => {
        if (showingFahrenheit) {
            tempElement.textContent = `${celsiusTemp}°C`;
            toggleBtn.textContent = "Show °F";
        } else {
            tempElement.textContent = `${fahrenheitTemp}°F`;
            toggleBtn.textContent = "Show °C";
        }
        showingFahrenheit = !showingFahrenheit;
    })
    document.getElementById("temp").appendChild(toggleBtn);
}

function displayIcon(data) {
    const iconCode = data.currentConditions.icon;
    const iconClass = iconMap[iconCode] || "wi-na";

    const iconPlace = document.getElementById("iconPlace");
    iconPlace.classList.add(iconClass);
    iconPlace.style.fontSize = "48px";
}