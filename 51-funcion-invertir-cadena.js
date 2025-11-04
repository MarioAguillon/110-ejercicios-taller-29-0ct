// Función que invierte el orden de los caracteres en una cadena
function invertirCadena(cadena) { // Recibe la cadena de texto
    // 1. .split('') convierte la cadena en un array de caracteres
    // 2. .reverse() invierte el orden de los elementos del array
    // 3. .join('') une los caracteres del array de nuevo en una cadena
    let cadenaInvertida = cadena.split('').reverse().join(''); // Cadena de métodos de array
    return cadenaInvertida; // Devuelve el resultado
}

let palabraOriginal = "JavaScript"; // Palabra de prueba

let resultado = invertirCadena(palabraOriginal); // Llama a la función

alert("Original: " + palabraOriginal + "\nInvertida: " + resultado); // Muestra ambos resultados