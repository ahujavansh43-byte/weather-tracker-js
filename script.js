const API_KEY = "dd8c66ab71f7bf9bfca588659e375b7a";

const btn = document.getElementById("searchBtn");
const input = document.getElementById("cityInput");
const weatherBox = document.getElementById("weatherDisplay");
const historyBox = document.getElementById("historyList");
const consoleBox = document.getElementById("eventLog");

window.onload = function () {
    showHistory();
};

// Event Loop Demo Function
function showEventLoopDemo() {

    consoleBox.innerHTML = "";

    consoleBox.innerHTML += "1️⃣ Sync Start<br>";

    setTimeout(function () {
        consoleBox.innerHTML += "4️⃣ setTimeout (Macrotask)<br>";
    }, 0);

    Promise.resolve().then(function () {
        consoleBox.innerHTML += "3️⃣ Promise.then (Microtask)<br>";
    });

    consoleBox.innerHTML += "[ASYNC] Start fetching<br>";
    consoleBox.innerHTML += "2️⃣ Sync End<br>";
}

async function getWeather(city) {

    showEventLoopDemo();

    weatherBox.innerHTML = "Loading...";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        );

        const data = await response.json();

        if (response.status === 404) {
            weatherBox.innerHTML = "<p style='color:red'>City not found</p>";
            return;
        }

        weatherBox.innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Condition: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind: ${data.wind.speed} m/s</p>
        `;

        consoleBox.innerHTML += "[ASYNC] Data received<br>";

        saveCity(city);

    } catch (error) {
        weatherBox.innerHTML = "<p style='color:red'>Error fetching data</p>";
    }
}

function saveCity(city) {

    let cities = JSON.parse(localStorage.getItem("cities")) || [];

    if (!cities.includes(city)) {
        cities.unshift(city);
        localStorage.setItem("cities", JSON.stringify(cities));
    }

    showHistory();
}

function showHistory() {

    historyBox.innerHTML = "";

    let cities = JSON.parse(localStorage.getItem("cities")) || [];

    cities.forEach(function (city) {

        const li = document.createElement("li");
        li.innerText = city;
        li.style.cursor = "pointer";

        li.addEventListener("click", function () {
            getWeather(city);
        });

        historyBox.appendChild(li);
    });
}

btn.addEventListener("click", function () {

    const city = input.value.trim();

    if (city !== "") {
        getWeather(city);
        input.value = "";
    }
});