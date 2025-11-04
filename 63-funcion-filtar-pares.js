// Función para filtrar números pares de un array
function obtenerSoloPares(numeros) { // Recibe el array de números
    // .filter() devuelve los elementos que cumplen la condición
    let pares = numeros.filter(num => num % 2 === 0); // Condición: el número es par
    return pares; // Devuelve el nuevo array
}

let listaNumeros = [1, 5, 8, 12, 3, 10, 7]; // Array de prueba
let resultado = obtenerSoloPares(listaNumeros); // Llama a la función

alert("Array original: " + listaNumeros.join(", ")); // Muestra el array original
alert("Números pares: " + resultado.join(", ")); // Muestra el array filtrado