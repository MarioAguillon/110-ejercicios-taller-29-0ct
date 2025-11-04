let nombres = ["Carlos", "Ana", "Benito", "Diana", "Esteban"]; // Array inicial de nombres
alert("Array original: " + nombres.join(", ")); // Muestra el array sin ordenar

nombres.sort(); // Usa .sort() sin parámetros para ordenar alfabéticamente (por defecto)

alert("Array ordenado alfabéticamente: " + nombres.join(", ")); // Muestra el array ordenado