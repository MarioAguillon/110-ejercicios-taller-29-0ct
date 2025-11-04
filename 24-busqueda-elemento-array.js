let frutas = ["Manzana", "Pera", "Mango", "Naranja", "Uva"]; // Array de ejemplo predefinido
let busqueda = prompt("Ingrese la fruta que desea buscar:").toLowerCase(); // Solicita la fruta y la convierte a minúsculas
let encontrado = false; // Bandera booleana: se inicializa en falso

// Bucle para recorrer cada elemento del array
for (let i = 0; i < frutas.length; i++) { // Itera sobre todas las frutas
    let frutaActual = frutas[i].toLowerCase(); // Obtiene la fruta actual y la convierte a minúsculas
    
    if (frutaActual === busqueda) { // Compara la fruta buscada con la fruta actual
        encontrado = true; // Si coinciden, cambia la bandera a verdadero
        break; // Detiene el bucle inmediatamente para ahorrar recursos
    }
}

if (encontrado) { // Comprueba el estado final de la bandera
    alert("¡Sí! La fruta " + busqueda.toUpperCase() + " se encuentra en el array."); // Mensaje de éxito
} else {
    alert("No se encontró la fruta " + busqueda.toUpperCase() + " en el array."); // Mensaje de no encontrado
}