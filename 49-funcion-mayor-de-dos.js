// Función que recibe dos números y devuelve el mayor
function encontrarMayor(num1, num2) { // Recibe dos números para comparar
    if (num1 > num2) { // Comprueba si el primer número es mayor
        return num1; // Devuelve el primer número
    } else {
        return num2; // Devuelve el segundo número (incluye el caso de ser iguales)
    }
}

let a = 25; // Primer valor de prueba
let b = 18; // Segundo valor de prueba

let mayorResultado = encontrarMayor(a, b); // Llama a la función

alert("Entre " + a + " y " + b + ", el mayor es: " + mayorResultado); // Muestra el resultado