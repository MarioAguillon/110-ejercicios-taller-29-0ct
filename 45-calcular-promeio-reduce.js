let notas = [3.5, 4.0, 3.8, 4.2]; // Array de notas
alert("Notas: " + notas.join(", ")); // Muestra las notas

// 1. Usar reduce para calcular la suma total
let suma = notas.reduce((acumulador, nota) => acumulador + nota, 0); // Suma todos los elementos
let cantidad = notas.length; // Obtiene la cantidad de elementos

// 2. Calcular el promedio
let promedio = suma / cantidad; // Divide la suma por la cantidad

alert("El promedio de las notas es: " + promedio.toFixed(2)); // Muestra el promedio con 2 decimales