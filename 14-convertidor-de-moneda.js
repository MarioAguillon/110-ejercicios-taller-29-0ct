const TASA_CAMBIO_USD = 4000; // Tasa de ejemplo: 1 unidad base equivale a 4000 unidades extranjeras
let cantidad = parseFloat(prompt("Ingrese la cantidad de dinero a convertir:")); // Solicita la cantidad de dinero

if (isNaN(cantidad) || cantidad < 0) { // Valida si la entrada es un número positivo
    alert("Error: Ingrese una cantidad de dinero válida."); // Muestra error si la cantidad es negativa o inválida
} else {
    // Realiza la conversión multiplicando la cantidad por la tasa fija
    let cantidadConvertida = cantidad * TASA_CAMBIO_USD; // Aplica la tasa de cambio
    
    // Usamos el locale 'es-CO' para dar formato de moneda a la salida
    let resultadoFormateado = cantidadConvertida.toLocaleString('es-CO', { // Formatea el número con separadores
        style: 'currency', // Indica que es un formato de moneda
        currency: 'USD' // Especifica la moneda (se puede cambiar por la local si se desea)
    });

    alert("La cantidad convertida es: " + resultadoFormateado); // Muestra el resultado formateado
}