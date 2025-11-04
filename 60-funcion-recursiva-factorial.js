// Función recursiva para calcular el factorial (n!)
function factorialRecursivo(n) { // Recibe el número n
    if (n < 0) { // Maneja números negativos
        return "Error: Factorial no definido para negativos."; // Retorna error
    }
    if (n === 0) { // Caso base de la recursión (detención)
        return 1; // Factorial de 0 es 1
    }
    // Paso recursivo: n * factorial(n - 1)
    return n * factorialRecursivo(n - 1); // La función se llama a sí misma
}

let numFactorial = 5; // Número de prueba

let resultado = factorialRecursivo(numFactorial); // Llama a la función
alert("El factorial recursivo de " + numFactorial + " es: " + resultado); // Muestra 120