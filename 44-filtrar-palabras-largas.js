let palabras = ["sol", "luna", "estrellas", "cielo", "galaxias"]; // Array de prueba
alert("Palabras originales: " + palabras.join(", ")); // Muestra el array inicial

// .filter() mantiene solo los elementos que cumplen la condición
let palabrasLargas = palabras.filter(palabra => palabra.length > 5); // Condición: longitud mayor a 5

alert("Palabras con más de 5 letras: " + palabrasLargas.join(", ")); // Muestra el array filtrado