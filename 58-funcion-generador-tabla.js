// Función que genera e imprime la tabla de multiplicar de un número
function generarTabla(numero) { // Recibe el número base
    console.log("Tabla del " + numero + ":"); // Encabezado en la consola

    for (let i = 1; i <= 10; i++) { // Itera de 1 a 10
        let resultado = numero * i; // Calcula el producto
        console.log(numero + " x " + i + " = " + resultado); // Imprime la línea de la tabla
    }
}

let numTabla = parseInt(prompt("Ingrese un número para generar su tabla de multiplicar:")); // Pide el número

if (!isNaN(numTabla)) { // Valida la entrada
    generarTabla(numTabla); // Llama a la función
    alert("Revisa la consola (F12) para ver la tabla."); // Avisa al usuario
} else {
    alert("Error: Ingrese un número válido."); // Mensaje de error
}