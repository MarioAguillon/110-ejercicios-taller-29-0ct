let nota1 = parseFloat(prompt("Ingrese la primera nota:")); // Solicita la primera nota
let nota2 = parseFloat(prompt("Ingrese la segunda nota:")); // Solicita la segunda nota
let nota3 = parseFloat(prompt("Ingrese la tercera nota:")); // Solicita la tercera nota

// La nota mínima de aprobación se define en 3.0 para este ejemplo
const NOTA_APROBACION = 3.0; // Define el umbral de aprobación

if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) { // Valida que todas sean números
    alert("Error: Por favor, ingrese valores numéricos para las tres notas."); // Muestra error si falta alguna nota
} else {
    // Suma las notas y divide por 3 para obtener el promedio
    let promedio = (nota1 + nota2 + nota3) / 3; // Calcula el promedio

    // Muestra el promedio redondeado
    alert("Su promedio es: " + promedio.toFixed(2)); // Muestra el promedio

    if (promedio >= NOTA_APROBACION) { // Compara el promedio con el umbral de aprobación
        alert("¡Felicidades! Usted ha APROBADO."); // Mensaje de éxito
    } else {
        alert("Lo siento, usted ha REPROBADO."); // Mensaje de fracaso
    }
}