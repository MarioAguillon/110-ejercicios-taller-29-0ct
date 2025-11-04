let numeroFinal = parseInt(prompt("Ingrese un número para contar hasta él:")); // Solicita el número final y lo convierte a entero

if (isNaN(numeroFinal) || numeroFinal <= 0) { // Verifica si la entrada es válida y positiva
    alert("Por favor, ingrese un número entero positivo válido."); // Muestra un error si es inválido
} else {
    console.log("Comenzando el conteo hasta " + numeroFinal + ":"); // Mensaje inicial en consola
    
    // El bucle for inicializa la variable i en 1, repite mientras i sea menor o igual al número final, e incrementa i en 1 en cada repetición.
    for (let i = 1; i <= numeroFinal; i++) { // Bucle para iterar desde 1 hasta el número final
        console.log(i); // Imprime el valor actual de i en la consola
    }
    
    console.log("Conteo finalizado."); // Mensaje de fin del conteo
}