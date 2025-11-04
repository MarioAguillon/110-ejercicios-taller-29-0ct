let palabras = ["javascript", "es", "poderoso"]; // Array inicial de prueba
alert("Array original: " + palabras.join(", ")); // Muestra el array inicial

// .map() itera sobre cada elemento y aplica la función (callback)
let mayusculas = palabras.map(function(palabra) { // Define una nueva función para cada elemento
    return palabra.toUpperCase(); // Retorna la palabra convertida a mayúsculas
}); // Crea un nuevo array con los resultados

alert("Array transformado a mayúsculas: " + mayusculas.join(", ")); // Muestra el nuevo array