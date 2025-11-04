let numeros = [10, 20, 35, 40, 50]; // Array inicial de números
alert("Array inicial: [" + numeros.join(", ") + "]"); // Muestra el array inicial

// .findIndex() busca el índice del primer elemento que cumple la condición definida por la función de flecha
// Condición: que el número sea mayor a 30
let indiceEncontrado = numeros.findIndex(num => num > 30); // Busca el índice donde el número es > 30 (el 35)

if (indiceEncontrado !== -1) { // -1 significa que no se encontró ningún elemento
    let valorAntiguo = numeros[indiceEncontrado]; // Guarda el valor que será reemplazado
    let nuevoValor = 99; // Define el nuevo valor

    numeros[indiceEncontrado] = nuevoValor; // Reemplaza el valor en la posición encontrada

    alert("Valor encontrado (> 30) en índice: " + indiceEncontrado + // Muestra el índice encontrado
          "\nValor antiguo: " + valorAntiguo + // Muestra el valor original
          "\nArray final: [" + numeros.join(", ") + "]"); // Muestra el array modificado
} else {
    alert("No se encontró ningún número mayor a 30."); // Mensaje si no se encuentra la condición
}