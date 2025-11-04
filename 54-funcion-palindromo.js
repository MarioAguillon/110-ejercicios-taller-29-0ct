// Función para verificar si una cadena es un palíndromo
function esPalindromo(cadena) { // Recibe la cadena de texto
    // Elimina espacios y convierte a minúsculas
    let cadenaLimpia = cadena.toLowerCase().replace(/ /g, ""); // Limpia la cadena

    // Invierte la cadena limpia
    let cadenaInvertida = cadenaLimpia.split('').reverse().join(''); // Invierte el orden

    // Compara la cadena original limpia con la invertida
    return cadenaLimpia === cadenaInvertida; // Devuelve true si son iguales
}

let palabra1 = "reconocer"; // Palíndromo
let palabra2 = "ejemplo"; // No palíndromo
let palabra3 = "Anita lava la tina"; // Palíndromo con espacios

alert("'" + palabra1 + "' ¿Es palíndromo? " + esPalindromo(palabra1)); // true
alert("'" + palabra2 + "' ¿Es palíndromo? " + esPalindromo(palabra2)); // false
alert("'" + palabra3 + "' ¿Es palíndromo? " + esPalindromo(palabra3)); // true