let numeroDecimal = 4.7; // Número de prueba
let numeroNegativo = -15; // Número de prueba

// Math.round() redondea al entero más cercano
let redondeo = Math.round(numeroDecimal); // Redondea 4.7 a 5

// Math.abs() devuelve el valor absoluto (sin signo negativo)
let absoluto = Math.abs(numeroNegativo); // Devuelve 15

// Math.random() genera un número flotante pseudo-aleatorio entre 0 (incluido) y 1 (excluido)
let aleatorio = Math.random(); // Devuelve un número entre 0 y 1

// Generar un número entero aleatorio entre 1 y 10
let aleatorioEntero = Math.floor(Math.random() * 10) + 1; // Fórmula para rango [1, 10]

alert("Redondeo de " + numeroDecimal + ": " + redondeo); // Muestra 5
alert("Valor absoluto de " + numeroNegativo + ": " + absoluto); // Muestra 15
alert("Número aleatorio (0-1): " + aleatorio.toFixed(4)); // Muestra un aleatorio (ej: 0.8732)
alert("Número aleatorio (1-10): " + aleatorioEntero); // Muestra un entero entre 1 y 10