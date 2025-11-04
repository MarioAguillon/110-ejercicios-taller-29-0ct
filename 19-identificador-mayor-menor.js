let numA = parseFloat(prompt("Ingrese el primer número:")); // Solicita el primer número
let numB = parseFloat(prompt("Ingrese el segundo número:")); // Solicita el segundo número
let numC = parseFloat(prompt("Ingrese el tercer número:")); // Solicita el tercer número

if (isNaN(numA) || isNaN(numB) || isNaN(numC)) { // Valida si todos son números
    alert("Error: Por favor, ingrese solo valores numéricos."); // Muestra error si la entrada es inválida
} else {
    let mayor = numA; // Inicializa el mayor con el primer número
    let menor = numA; // Inicializa el menor con el primer número

    if (numB > mayor) { // Comprueba si el segundo es mayor que el mayor actual
        mayor = numB; // Actualiza el mayor
    }
    if (numC > mayor) { // Comprueba si el tercero es mayor que el mayor actual
        mayor = numC; // Actualiza el mayor
    }

    if (numB < menor) { // Comprueba si el segundo es menor que el menor actual
        menor = numB; // Actualiza el menor
    }
    if (numC < menor) { // Comprueba si el tercero es menor que el menor actual
        menor = numC; // Actualiza el menor
    }

    alert("El número mayor es: " + mayor + "\nEl número menor es: " + menor); // Muestra ambos resultados
}