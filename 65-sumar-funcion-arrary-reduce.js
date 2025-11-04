// Función para sumar todos los elementos de un array
function sumarArray(numeros) { // Recibe el array
    // .reduce() reduce el array a un único valor (la suma)
    let suma = numeros.reduce((acumulador, actual) => acumulador + actual, 0); // Inicia el acumulador en 0
    return suma; // Devuelve el resultado final
}

let notas = [15, 20, 5, 10]; // Array de prueba
let resultado = sumarArray(notas); // Llama a la función

alert("Array: " + notas.join(", ")); // Muestra el array
alert("La suma total es: " + resultado); // Muestra la suma (50)