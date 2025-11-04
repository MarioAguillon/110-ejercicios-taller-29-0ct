// Función que comprueba si un número es par o impar
function esPar(numero) { // Recibe el número a verificar
    return numero % 2 === 0; // Devuelve true si el resto de la división por 2 es 0
}

let numPrueba1 = 14; // Número par de prueba
let numPrueba2 = 9; // Número impar de prueba

let resultado1 = esPar(numPrueba1); // Llama con el número par
let resultado2 = esPar(numPrueba2); // Llama con el número impar

alert(numPrueba1 + " es par: " + resultado1); // Muestra 'true'
alert(numPrueba2 + " es par: " + resultado2); // Muestra 'false'