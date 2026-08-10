const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertButton = document.getElementById("convertBtn");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");

const errorMessage = document.getElementById("errorMessage");


function showError(message) {
    errorMessage.textContent = message;

    celsiusResult.textContent = "-- °C";
    fahrenheitResult.textContent = "-- °F";
    kelvinResult.textContent = "-- K";
}


function clearError() {
    errorMessage.textContent = "";
}


function roundValue(value) {
    return Number(value.toFixed(2));
}


function convertTemperature() {

    clearError();

    const inputValue = temperatureInput.value.trim();
    const unit = unitSelect.value;

    if (inputValue === "") {
        showError("Please enter a temperature.");
        return;
    }

    const temperature = Number(inputValue);

    if (!Number.isFinite(temperature)) {
        showError("Please enter a valid numeric temperature.");
        return;
    }

    let celsius;
    let fahrenheit;
    let kelvin;

    if (unit === "celsius") {

        celsius = temperature;

        if (celsius < -273.15) {
            showError("Temperature cannot be below absolute zero (-273.15°C).");
            return;
        }

        fahrenheit = (celsius * 9 / 5) + 32;
        kelvin = celsius + 273.15;

    } else if (unit === "fahrenheit") {

        fahrenheit = temperature;

        if (fahrenheit < -459.67) {
            showError("Temperature cannot be below absolute zero (-459.67°F).");
            return;
        }

        celsius = (fahrenheit - 32) * 5 / 9;
        kelvin = celsius + 273.15;

    } else if (unit === "kelvin") {

        kelvin = temperature;

        if (kelvin < 0) {
            showError("Temperature in Kelvin cannot be below 0 K.");
            return;
        }

        celsius = kelvin - 273.15;
        fahrenheit = (celsius * 9 / 5) + 32;
    }

    celsiusResult.textContent = `${roundValue(celsius)} °C`;
    fahrenheitResult.textContent = `${roundValue(fahrenheit)} °F`;
    kelvinResult.textContent = `${roundValue(kelvin)} K`;
}


convertButton.addEventListener("click", convertTemperature);


temperatureInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        convertTemperature();
    }
});