let montoCompra = parseFloat(prompt("Ingrese el monto total de la compra:")); // Solicita el monto total
let descuento = 0; // Inicializa el descuento en 0%

if (isNaN(montoCompra) || montoCompra < 0) { // Valida si el monto es positivo y numérico
    alert("Error: Ingrese un monto de compra válido."); // Muestra error si el monto es inválido
} else {
    if (montoCompra >= 1000) { // Condición para un monto grande (ej. mayor o igual a 1000)
        descuento = 0.15; // Aplica 15% de descuento
    } else if (montoCompra >= 500) { // Condición para un monto mediano (ej. entre 500 y 999.99)
        descuento = 0.10; // Aplica 10% de descuento
    }
    
    let montoDescuento = montoCompra * descuento; // Calcula el valor del descuento
    let montoFinal = montoCompra - montoDescuento; // Calcula el monto final a pagar

    alert("Monto inicial: " + montoCompra.toFixed(2) + // Muestra el monto inicial
          "\nDescuento aplicado (" + (descuento * 100) + "%): " + montoDescuento.toFixed(2) + // Muestra el valor del descuento
          "\nTotal a pagar: " + montoFinal.toFixed(2)); // Muestra el monto final
}