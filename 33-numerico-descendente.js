let puntos = [40, 100, 1, 5, 25, 10]; // Array de números desordenados
alert("Array original: " + puntos.join(", ")); // Muestra el array inicial

// Usa la función comparadora (a, b) => b - a para ordenar de forma descendente
puntos.sort((a, b) => b - a); // Ordena los números de forma descendente (de mayor a menor)

alert("Array ordenado numéricamente (Descendente): " + puntos.join(", ")); // Muestra el array ordenado