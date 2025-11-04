let peso = parseFloat(prompt("Ingrese su peso en kilogramos (kg):")); // Solicita el peso al usuario
let altura = parseFloat(prompt("Ingrese su altura en metros (m):")); // Solicita la altura al usuario

if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) { // Valida si los valores son numéricos y positivos
    alert("Error: Por favor, ingrese valores válidos y positivos."); // Muestra un error si la entrada es inválida
} else {
    // La fórmula del IMC es: peso / (altura * altura)
    let imc = peso / (altura * altura); // Calcula el IMC
    
    // Se usa toFixed(2) para redondear el resultado a dos decimales
    alert("Su Índice de Masa Corporal (IMC) es: " + imc.toFixed(2)); // Muestra el resultado final
}