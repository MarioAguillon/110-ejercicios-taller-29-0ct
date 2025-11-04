let numeros = [1, 4, 7, 10, 15, 22, 9]; // Array inicial de números
alert("Array original: " + numeros.join(", ")); // Muestra el array inicial

// .filter() itera y mantiene solo los elementos para los cuales la función devuelve 'true'
let pares = numeros.filter(function(numero) { // Define una nueva función de prueba para cada número
    return numero % 2 === 0; // La condición: devuelve true si el número es par (resto de la división es 0)
}); // Crea un nuevo array solo con los números pares

alert("Números pares filtrados: " + pares.join(", ")); // Muestra el array de pares