let promedio = parseFloat(prompt("Ingrese la nota promedio final (0 a 5.0):")); // Solicita la nota promedio

if (isNaN(promedio) || promedio < 0 || promedio > 5) { // Valida el rango y el tipo de dato
    alert("Error: Ingrese un promedio válido entre 0 y 5.0."); // Mensaje de error
} else {
    let calificacion; // Variable para almacenar la calificación final

    if (promedio >= 4.5) { // Rango A: 4.5 a 5.0
        calificacion = 'A'; // Asigna la calificación A
    } else if (promedio >= 4.0) { // Rango B: 4.0 a 4.49
        calificacion = 'B'; // Asigna la calificación B
    } else if (promedio >= 3.5) { // Rango C: 3.5 a 3.99
        calificacion = 'C'; // Asigna la calificación C
    } else if (promedio >= 3.0) { // Rango D: 3.0 a 3.49
        calificacion = 'D'; // Asigna la calificación D
    } else {
        calificacion = 'Reprobado'; // Cualquier otro caso (menor a 3.0)
    }

    alert("El estudiante obtiene una calificación de: " + calificacion); // Muestra el resultado final
}
