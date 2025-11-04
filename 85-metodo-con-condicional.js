let stockProducto = { // Objeto que gestiona el inventario
    nombre: "Camiseta", // Nombre del producto
    cantidad: 15, // Cantidad en stock (propiedad)

    // Método que verifica si el producto está disponible
    verificarStock: function(cantidadSolicitada) { // Recibe la cantidad
        if (this.cantidad >= cantidadSolicitada) { // Condicional: verifica si hay suficiente stock
            return "Disponible. Puede realizar la compra."; // Retorna positivo
        } else {
            return "No disponible. Solo quedan " + this.cantidad + " unidades."; // Retorna negativo
        }
    }
};

alert(stockProducto.verificarStock(10)); // Muestra "Disponible..." (15 > 10)
alert(stockProducto.verificarStock(20)); // Muestra "No disponible..." (15 < 20)