// Función para filtrar números mayores a 10
function filtrarMayoresADiez(numeros) { // Recibe el array
    // .filter() usa la función de prueba para mantener solo los que devuelvan true
    let mayores = numeros.filter(num => num > 10); // Condición: el número debe ser mayor a 10
    return mayores; // Devuelve el array filtrado
}

let listaValores = [5, 12, 8, 20, 3, 15]; // Array de prueba
let resultado = filtrarMayoresADiez(listaValores); // Llama a la función

alert("Array original: " + listaValores.join(", ")); // Muestra el array original
alert("Números mayores a 10: " + resultado.join(", ")); // Muestra los resultados (12, 20, 15)