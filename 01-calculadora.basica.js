let num1 = parseFloat(prompt("Ingrese el primer número")); // Solicita el primer número y convierte a flotante [cite: 57]
let operador = prompt("Ingrese el operador (+, -, *, /)"); // Solicita el operador a usar [cite: 57]
let num2 = parseFloat(prompt("Ingrese el segundo número")); // Solicita el segundo número y convierte a flotante [cite: 57]
let resultado; // Declara la variable para almacenar el resultado [cite: 57]

if (operador === '+') { // Comprueba si el operador es suma [cite: 57]
    resultado = num1 + num2; // Realiza la suma [cite: 57]
} else if (operador === '-') { // Comprueba si es resta [cite: 57]
    resultado = num1 - num2; // Realiza la resta [cite: 57]
} else if (operador === '*') { // Comprueba si es multiplicación [cite: 57]
    resultado = num1 * num2; // Realiza la multiplicación [cite: 57]
} else if (operador === '/') { // Comprueba si es división [cite: 57]
    if (num2 === 0) { // Valida si el divisor es cero [cite: 58]
        resultado = "Error: División por cero"; // Mensaje de error si se divide por cero [cite: 58]
    } else {
        resultado = num1 / num2; // Realiza la división [cite: 58]
    }
} else {
    resultado = "Operador inválido"; // Mensaje para operador no reconocido [cite: 58]
}

alert("El resultado es: " + resultado); // Muestra el resultado final al usuario [cite: 58]