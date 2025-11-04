// Función que imprime números dentro de un rango
function contarEnRango(inicio, fin) { // Recibe el inicio y el fin del rango
    if (inicio > fin) { // Comprueba si el inicio es mayor que el fin
        console.log("El número de inicio debe ser menor o igual al número de fin."); // Mensaje de error de lógica
        return; // Detiene la ejecución de la función
    }

    console.log("Números en el rango de " + inicio + " a " + fin + ":"); // Mensaje de encabezado

    for (let i = inicio; i <= fin; i++) { // Bucle desde el inicio hasta el fin
        console.log(i); // Imprime cada número
    }
}

let numInicio = parseInt(prompt("Ingrese el número de inicio del rango:")); // Pide el inicio
let numFin = parseInt(prompt("Ingrese el número de fin del rango:")); // Pide el fin

if (!isNaN(numInicio) && !isNaN(numFin)) { // Valida ambas entradas
    contarEnRango(numInicio, numFin); // Llama a la función
    alert("Revisa la consola (F12) para ver los números."); // Avisa al usuario
} else {
    alert("Error: Ingrese números enteros válidos."); // Mensaje de error
}