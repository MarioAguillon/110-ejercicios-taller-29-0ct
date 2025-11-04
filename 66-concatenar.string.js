// Función para unir un array de strings en una sola cadena
function unirCadenas(cadenas) { // Recibe el array de strings
    // .join() une todos los elementos de un array usando el separador especificado
    let cadenaUnida = cadenas.join(", "); // Usa ", " como separador
    return cadenaUnida; // Devuelve la cadena resultante
}

let palabras = ["hola", "mundo", "soy", "programador"]; // Array de prueba
let frase = unirCadenas(palabras); // Llama a la función

alert("Array original: [" + palabras.join(", ") + "]"); // Muestra el array original
alert("Cadena concatenada: " + frase); // Muestra la frase unida