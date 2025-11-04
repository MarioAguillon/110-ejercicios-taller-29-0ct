// Función para encontrar el valor máximo en un array
function encontrarMaximo(arr) { // Recibe el array
    if (arr.length === 0) { // Verifica si el array está vacío
        return "Array vacío."; // Retorna error si está vacío
    }

    let maximo = arr[0]; // Inicializa el máximo con el primer elemento
    
    for (let i = 1; i < arr.length; i++) { // Recorre el array desde el segundo elemento
        if (arr[i] > maximo) { // Compara si el actual es mayor
            maximo = arr[i]; // Actualiza el máximo
        }
    }
    return maximo; // Devuelve el número más grande
}

let numeros = [45, 12, 99, 5, 68]; // Array de prueba
let resultado = encontrarMaximo(numeros); // Llama a la función

alert("El número máximo en el array es: " + resultado); // Muestra 99