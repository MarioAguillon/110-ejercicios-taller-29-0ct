// Función para calcular el área de un círculo (radio como parámetro)
function calcularAreaCirculo(radio) { // Recibe el radio
    const PI = Math.PI; // Constante PI de JavaScript (aproximadamente 3.14159)
    let area = PI * radio * radio; // Aplica la fórmula: PI * radio^2
    return area.toFixed(2); // Devuelve el área redondeada a 2 decimales
}

let radioUsuario = parseFloat(prompt("Ingrese el radio del círculo:")); // Pide el radio

if (!isNaN(radioUsuario) && radioUsuario > 0) { // Valida la entrada
    let resultado = calcularAreaCirculo(radioUsuario); // Llama a la función
    alert("El área del círculo es: " + resultado); // Muestra el resultado
} else {
    alert("Error: Ingrese un valor de radio positivo válido."); // Mensaje de error
}