let numeroSecreto = 5; // Definir el número que el usuario debe adivinar
let intento; // Variable para almacenar la suposición del usuario
let intentosRealizados = 0; // Contador de intentos

alert("Adivina el número secreto entre 1 y 10."); // Instrucciones iniciales

do {
    let input = prompt("Ingresa tu suposición:"); // Pedir la suposición al usuario
    intento = parseInt(input); // Convertir la suposición a número entero
    intentosRealizados++; // Incrementar el contador de intentos

    if (isNaN(intento)) { // Validar si la entrada no es un número
        alert("Entrada inválida. Por favor, ingresa un número."); // Avisar de entrada inválida
    } else if (intento < numeroSecreto) { // Verificar si el intento es menor
        alert("¡Demasiado bajo! Intenta con un número mayor."); // Dar pista para subir
    } else if (intento > numeroSecreto) { // Verificar si el intento es mayor
        alert("¡Demasiado alto! Intenta con un número menor."); // Dar pista para bajar
    }

} while (intento !== numeroSecreto); // El bucle se detiene cuando el intento es correcto

alert("¡Felicidades! Adivinaste el número secreto (" + numeroSecreto + ") en " + intentosRealizados + " intentos."); // Mensaje de éxito