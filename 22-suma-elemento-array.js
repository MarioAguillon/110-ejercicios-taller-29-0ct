let numeros = []; // Inicializa un array vacío para los números
let suma = 0; // Inicializa la variable acumuladora para la suma

// Bucle para pedir 5 números y llenar el array
for (let i = 0; i < 5; i++) { // Itera 5 veces para pedir 5 valores
    let input = prompt("Ingrese el número #" + (i + 1) + ":"); // Solicita el número
    let num = parseFloat(input); // Convierte la entrada a número

    if (!isNaN(num)) { // Verifica si la entrada es un número válido
        numeros.push(num); // Agrega el número al array
    } else {
        alert("Entrada inválida. Intente de nuevo."); // Avisa de error y repite la iteración (se necesita lógica adicional para repetir el prompt, pero simplificamos aquí)
        i--; // Retrocede el contador para volver a pedir el mismo número
    }
}

// Bucle para iterar sobre el array y sumar los elementos
for (let i = 0; i < numeros.length; i++) { // Recorre el array
    suma += numeros[i]; // Acumula el valor de cada elemento
}

alert("El array de números es: [" + numeros.join(", ") + // Muestra el array completo
      "]\nLa suma de todos los elementos es: " + suma.toFixed(2)); // Muestra la suma total