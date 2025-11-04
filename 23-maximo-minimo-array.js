// Array inicial de ejemplo. Se podría pedir al usuario, pero se simplifica para la lógica.
let numeros = [45, 12, 67, 8, 93, 30]; // Array de prueba predefinido

let maximo = numeros[0]; // Inicializa el máximo con el primer elemento del array
let minimo = numeros[0]; // Inicializa el mínimo con el primer elemento del array

// Bucle para recorrer el array a partir del segundo elemento (índice 1)
for (let i = 1; i < numeros.length; i++) { // Itera desde el segundo elemento
    let actual = numeros[i]; // Valor del elemento actual

    if (actual > maximo) { // Comprueba si el valor actual es mayor que el máximo guardado
        maximo = actual; // Actualiza la variable 'maximo'
    }

    if (actual < minimo) { // Comprueba si el valor actual es menor que el mínimo guardado
        minimo = actual; // Actualiza la variable 'minimo'
    }
}

alert("Array: [" + numeros.join(", ") + // Muestra el array
      "]\nEl valor máximo es: " + maximo + // Muestra el valor máximo
      "\nEl valor mínimo es: " + minimo); // Muestra el valor mínimo