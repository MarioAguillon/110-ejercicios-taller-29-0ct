let temperatura = parseFloat(prompt("Ingrese la temperatura:")); // Solicita la temperatura y la convierte a flotante [cite: 63]
let tipoConversion = prompt("¿Desea convertir a Fahrenheit (F) o Celsius (C)?").toUpperCase(); // Solicita el tipo de conversión y lo convierte a mayúsculas [cite: 63]
let resultadoConversion; // Declara la variable para el resultado [cite: 63]

if (isNaN(temperatura)) { // Verifica si la temperatura es un número válido [cite: 63]
    alert("Por favor, ingrese una temperatura válida."); // Mensaje de error [cite: 63]
} else {
    if (tipoConversion === 'F') { // Condición para convertir a Fahrenheit (C a F) [cite: 63]
        resultadoConversion = (temperatura * 9 / 5) + 32; // Aplica la fórmula C a F [cite: 64]
        alert(temperatura + "°C es " + resultadoConversion.toFixed(2) + "°F"); // Muestra el resultado [cite: 64]
    } else if (tipoConversion === 'C') { // Condición para convertir a Celsius (F a C) [cite: 64]
        resultadoConversion = (temperatura - 32) * 5 / 9; // Aplica la fórmula F a C [cite: 64]
        alert(temperatura + "°F es " + resultadoConversion.toFixed(2) + "°C"); // Muestra el resultado [cite: 65]
    } else {
        alert("Tipo de conversión inválido. Por favor, ingrese F o C"); // Mensaje para opción no reconocida [cite: 65]
    }
}