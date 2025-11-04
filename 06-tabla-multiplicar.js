let numeroTabla = parseInt(prompt("Ingrese el número del que desea ver la tabla de multiplicar:")); // Solicita el número para la tabla

if (isNaN(numeroTabla)) { // Verifica si la entrada es un número válido
    alert("Por favor, ingrese un número entero válido."); // Muestra un error si no es un número
} else {
    console.log("Tabla de multiplicar del " + numeroTabla + ":"); // Encabezado de la tabla en consola
    
    // Bucle para iterar del 1 al 10.
    for (let i = 1; i <= 10; i++) { // Itera 10 veces (multiplicadores de 1 a 10)
        let resultado = numeroTabla * i; // Calcula el producto
        // Muestra la operación completa en la consola: N x I = Resultado
        console.log(numeroTabla + " x " + i + " = " + resultado); // Imprime cada línea de la tabla
    }
    
    alert("La tabla de multiplicar se ha impreso en la consola (F12)."); // Avisa al usuario dónde ver la tabla
}