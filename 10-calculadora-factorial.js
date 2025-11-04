let numero = parseInt(prompt("Ingrese un número para calcular su factorial:")); // Solicita el número
let factorial = 1; // Inicializa el resultado del factorial en 1

if (isNaN(numero) || numero < 0) { // Valida si el número es negativo o no es un número
    alert("Por favor, ingrese un número entero positivo válido."); // Mensaje de error para entradas inválidas
} else if (numero === 0) { // El factorial de 0 es 1 por definición
    alert("El factorial de 0 es: 1"); // Caso especial para 0
} else {
    // Bucle for que itera desde el número ingresado hasta 1 (descendente)
    for (let i = numero; i >= 1; i--) { // Bucle de cuenta regresiva
        factorial *= i; // Multiplica el resultado actual por el número de la iteración
    }
    alert("El factorial de " + numero + " es: " + factorial); // Muestra el resultado final
}