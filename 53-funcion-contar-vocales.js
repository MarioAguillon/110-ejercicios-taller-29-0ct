// Función para contar el número de vocales en una cadena
function contarVocales(cadena) { // Recibe el texto
    let contador = 0; // Inicializa el contador de vocales
    // Convierte a minúsculas para hacer la comparación más fácil
    let cadenaMin = cadena.toLowerCase(); // Texto en minúsculas

    // Itera sobre cada carácter de la cadena
    for (let i = 0; i < cadenaMin.length; i++) { // Recorre la cadena carácter por carácter
        let caracter = cadenaMin[i]; // Carácter actual

        // Comprueba si el carácter es una vocal
        if (caracter === 'a' || caracter === 'e' || caracter === 'i' || caracter === 'o' || caracter === 'u') { // Condición de vocal
            contador++; // Incrementa el contador si es vocal
        }
    }
    return contador; // Devuelve el conteo final
}

let textoPrueba = "Programacion en JavaScript"; // Texto de prueba
let resultado = contarVocales(textoPrueba); // Llama a la función

alert("El texto: '" + textoPrueba + "' tiene " + resultado + " vocales."); // Muestra el resultado