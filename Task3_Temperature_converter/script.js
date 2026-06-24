function convertTemperature() {

    let temp = parseFloat(document.getElementById("temperature").value);
    let unit = document.getElementById("unit").value;
    let result = document.getElementById("result");

    if (isNaN(temp)) {
        result.innerHTML = "⚠️ Please enter a valid temperature.";
        return;
    }

    let celsius, fahrenheit, kelvin;

    if (unit === "celsius") {
        celsius = temp;
        fahrenheit = (temp * 9/5) + 32;
        kelvin = temp + 273.15;
    }
    else if (unit === "fahrenheit") {
        celsius = (temp - 32) * 5/9;
        fahrenheit = temp;
        kelvin = celsius + 273.15;
    }
    else if (unit === "kelvin") {
        celsius = temp - 273.15;
        fahrenheit = (celsius * 9/5) + 32;
        kelvin = temp;
    }

    result.innerHTML =
        `<p><b>Celsius:</b> ${celsius.toFixed(2)} °C</p>
         <p><b>Fahrenheit:</b> ${fahrenheit.toFixed(2)} °F</p>
         <p><b>Kelvin:</b> ${kelvin.toFixed(2)} K</p>`;
}