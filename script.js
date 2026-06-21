let celsius = Number(prompt("Ingrese la temperatusa en grados Celsius: "));

while(isNaN(celsius)){
    celsius = Number(
        prompt("Error. Ingrese un número válido:")
    );
    
}

    let fahrenheit = (celsius * 9/5) + 32;
    let kelvin = celsius + 273.15;
    let resultadoKelvin = document.getElementById("kelvin");
    let resultadoFahrenheit = document.getElementById("fahrenheit");
    
    resultadoKelvin.textContent = `Grados Kelvin: ${kelvin.toFixed(2)}`;

resultadoFahrenheit.textContent =
`Grados Fahrenheit: ${fahrenheit.toFixed(2)}`;