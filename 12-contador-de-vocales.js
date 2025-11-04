let frase = prompt("Ingrese una frase o palabra:"); // Solicita la frase al usuario
let contadorVocales = 0; // Inicializa el contador de vocales

// Convertir toda la frase a minúsculas para simplificar la comparación (no distinguir entre A y a)
let fraseMinusculas = frase.toLowerCase(); // Convierte la frase a minúsculas

// Bucle for para iterar sobre cada carácter de la frase
for (let i = 0; i < fraseMinusculas.length; i++) { // Itera desde el primer carácter hasta el último
    let caracter = fraseMinusculas[i]; // Obtiene el carácter actual de la posición i

    // Comprueba si el carácter actual es una vocal
    if (caracter === 'a' || caracter === 'e' || caracter === 'i' || caracter === 'o' || caracter === 'u') { // Compara con las 5 vocales
        contadorVocales++; // Incrementa el contador si encuentra una vocal
    }
}

alert("La frase tiene " + contadorVocales + " vocales."); // Muestra el resultado final