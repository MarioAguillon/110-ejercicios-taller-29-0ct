// Función que sirve como "molde" o fábrica de objetos Producto
function crearProducto(nombre, precio) { // Recibe las propiedades deseadas
    return { // Devuelve un nuevo objeto
        nombre: nombre, // Asigna el nombre
        precio: precio, // Asigna el precio
        // Método que usa las propiedades del objeto recién creado
        mostrarPrecio: function() { // Método para el producto
            return this.nombre + " cuesta $" + this.precio; // Usa 'this'
        }
    };
}

let productoA = crearProducto("Teléfono", 800); // Crea el Producto A
let productoB = crearProducto("Auriculares", 150); // Crea el Producto B

alert(productoA.mostrarPrecio()); // Muestra el precio del Teléfono
alert(productoB.mostrarPrecio()); // Muestra el precio de los Auriculares