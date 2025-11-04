// Función recursiva para el N-ésimo término de Fibonacci
function fibonacciRecursivo(n) { // Recibe la posición n
    if (n <= 0) { // Maneja posiciones inválidas
        return 0; // El primer término (posición 0 o menor) es 0
    }
    if (n === 1) { // Segundo caso base de la recursión (detención)
        return 1; // El segundo término (posición 1) es 1
    }
    // Paso recursivo: fib(n-1) + fib(n-2)
    return fibonacciRecursivo(n - 1) + fibonacciRecursivo(n - 2); // Suma de los dos anteriores
}

let posicion = 7; // Posición que queremos calcular (término 7)
// La secuencia es: 0, 1, 1, 2, 3, 5, 8, 13...

let resultado = fibonacciRecursivo(posicion); // Llama a la función
alert("El término de Fibonacci en la posición " + posicion + " es: " + resultado); // Muestra 13