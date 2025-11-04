// Función para calcular el promedio de un array
function calcularPromedio(arr) { // Recibe el array
    if (arr.length === 0) { // Verifica si el array está vacío
        return 0; // Retorna 0 para evitar división por cero
    }

    // Usa reduce para sumar todos los elementos
    let suma = arr.reduce((acc, current) => acc + current, 0); // Calcula la suma total

    // Calcula el promedio
    let promedio = suma / arr.length; // Divide la suma por la cantidad de elementos
    
    return promedio.toFixed(2); // Devuelve el promedio con 2 decimales
}

let notas = [3.5, 4.0, 4.5, 3.8]; // Array de notas
let promedioNotas = calcularPromedio(notas); // Llama a la función

alert("El promedio de las notas es: " + promedioNotas); // Muestra 3.95