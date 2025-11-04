// Función para elevar cada elemento de un array al cuadrado
function elevarAlCuadrado(numeros) { // Recibe el array de números
    // .map() aplica la función a cada elemento para crear un nuevo array
    let cuadrados = numeros.map(num => num * num); // La función eleva el número al cuadrado
    return cuadrados; // Devuelve el array de resultados
}

let valores = [2, 3, 4, 5]; // Array de prueba
let resultado = elevarAlCuadrado(valores); // Llama a la función

alert("Valores originales: " + valores.join(", ")); // Muestra el array original
alert("Valores al cuadrado: " + resultado.join(", ")); // Muestra el array transformados