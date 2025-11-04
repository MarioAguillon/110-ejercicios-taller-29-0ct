// Función para encontrar el valor máximo usando .reduce()
function encontrarMaximoReduce(numeros) { // Recibe el array
    if (numeros.length === 0) return undefined; // Maneja el caso de array vacío

    // .reduce() compara el acumulador (max) con el valor actual (curr)
    let maximo = numeros.reduce((max, curr) => { // Función de comparación
        return (curr > max) ? curr : max; // Si el actual es mayor, lo devuelve como nuevo máximo; sino, mantiene el anterior
    }); // No se necesita valor inicial si el array no está vacío

    return maximo; // Devuelve el número más grande
}

let temperaturas = [28, 32, 19, 35, 22]; // Array de prueba
let maxTemp = encontrarMaximoReduce(temperaturas); // Llama a la función

alert("Temperaturas: " + temperaturas.join(", ")); // Muestra el array
alert("La temperatura máxima es: " + maxTemp); // Muestra 35