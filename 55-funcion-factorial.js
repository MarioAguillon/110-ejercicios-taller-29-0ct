// Función para calcular el factorial de un número
function calcularFactorial(n) { // Recibe el número n
    if (n < 0 || !Number.isInteger(n)) { // Valida si es negativo o no entero
        return "Error: Ingrese un entero positivo."; // Retorna mensaje de error
    }
    if (n === 0) { // El factorial de 0 es 1
        return 1; // Caso base
    }

    let factorial = 1; // Inicializa el acumulador
    for (let i = 1; i <= n; i++) { // Bucle desde 1 hasta n
        factorial *= i; // Multiplica el acumulador por i
    }
    return factorial; // Devuelve el resultado
}

alert("Factorial de 5: " + calcularFactorial(5)); // Muestra 120 (5*4*3*2*1)
alert("Factorial de 7: " + calcularFactorial(7)); // Muestra 5040