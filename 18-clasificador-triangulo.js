let ladoA = parseFloat(prompt("Ingrese la longitud del lado A:")); // Solicita el lado A
let ladoB = parseFloat(prompt("Ingrese la longitud del lado B:")); // Solicita el lado B
let ladoC = parseFloat(prompt("Ingrese la longitud del lado C:")); // Solicita el lado C

if (isNaN(ladoA) || isNaN(ladoB) || isNaN(ladoC) || ladoA <= 0 || ladoB <= 0 || ladoC <= 0) { // Valida que sean números positivos
    alert("Error: Ingrese longitudes de lado válidas y positivas."); // Mensaje de error
} else {
    let tipoTriangulo; // Variable para almacenar la clasificación

    if (ladoA === ladoB && ladoB === ladoC) { // Condición para Equilátero (3 lados iguales)
        tipoTriangulo = "Equilátero"; // Los tres lados son iguales
    } else if (ladoA === ladoB || ladoA === ladoC || ladoB === ladoC) { // Condición para Isósceles (2 lados iguales)
        tipoTriangulo = "Isósceles"; // Al menos dos lados son iguales
    } else {
        tipoTriangulo = "Escaleno"; // Ningún lado es igual
    }

    alert("El triángulo es: " + tipoTriangulo); // Muestra la clasificación final
}