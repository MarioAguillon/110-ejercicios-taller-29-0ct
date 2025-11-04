let numero = parseInt(prompt("Ingrese un número para verificar si es par o impar:")); // Solicita el número y lo convierte a entero

if (isNaN(numero)) { // Verifica si el valor ingresado es realmente un número
    alert("Por favor, ingrese un número entero válido."); // Muestra un mensaje de error
} else {
    // El operador % (módulo) devuelve el resto de la división. Si el resto al dividir por 2 es 0, es par.
    if (numero % 2 === 0) { // Comprueba si el resto de la división por 2 es cero (par)
        alert("El número " + numero + " es par."); // Mensaje para números pares
    } else {
        alert("El número " + numero + " es impar."); // Mensaje para números impares
    }
}