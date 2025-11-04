let edad = parseInt(prompt("Ingrese su edad:")); // Solicita la edad y la convierte a número entero [cite: 61]

if (isNaN(edad)) { // Verifica si la edad es un número válido [cite: 61]
    alert("Por favor, ingrese una edad válida (número)."); // Mensaje de error [cite: 61]
} else if (edad >= 18) { // Condición para verificar si es mayor de edad (18 o más) [cite: 61]
    alert("Usted es mayor de edad."); // Mensaje para mayores [cite: 62]
} else {
    alert("Usted es menor de edad."); // Mensaje para menores [cite: 62]
}