let base = parseFloat(prompt("Ingrese la base del rectángulo:")); // Solicita el valor de la base
let altura = parseFloat(prompt("Ingrese la altura del rectángulo:")); // Solicita el valor de la altura

// Valida que ambas sean números válidos y mayores a cero
if (isNaN(base) || isNaN(altura) || base <= 0 || altura <= 0) { // Comprueba validez y positividad
    alert("Error: Ingrese valores numéricos positivos para la base y la altura."); // Mensaje de error
} else {
    let area = base * altura; // Calcula el área (fórmula A = b * h)
    alert("El área del rectángulo es: " + area.toFixed(2)); // Muestra el área con dos decimales
}