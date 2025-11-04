// Función para buscar un elemento dentro de un array
function buscarEnArray(arr, valor) { // Recibe el array y el valor a buscar
    // .includes() es un método simple que devuelve true si encuentra el valor
    return arr.includes(valor); // Devuelve true o false
}

let frutas = ["manzana", "banana", "uva", "kiwi"]; // Array de prueba
let busqueda1 = "banana"; // Valor que existe
let busqueda2 = "fresa"; // Valor que no existe

let resultado1 = buscarEnArray(frutas, busqueda1); // Llama para el valor existente
let resultado2 = buscarEnArray(frutas, busqueda2); // Llama para el valor no existente

alert("¿Está 'banana'? " + resultado1); // Muestra 'true'
alert("¿Está 'fresa'? " + resultado2); // Muestra 'false'