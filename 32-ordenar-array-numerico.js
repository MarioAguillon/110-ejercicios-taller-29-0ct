let numeros = [40, 100, 1, 5, 25, 10]; // Array de números desordenados
alert("Array original: " + numeros.join(", ")); // Muestra el array inicial

// .sort() requiere una función comparadora (a, b) => a - b para ordenar números correctamente
numeros.sort((a, b) => a - b); // Ordena los números de forma ascendente (de menor a mayor)

alert("Array ordenado numéricamente (Ascendente): " + numeros.join(", ")); // Muestra el array ordenado