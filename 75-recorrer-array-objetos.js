let productos = [ // Array de objetos
    { id: 101, nombre: "Laptop", precio: 1200 },
    { id: 102, nombre: "Mouse", precio: 25 },
    { id: 103, nombre: "Teclado", precio: 75 }
];

console.log("Nombres y precios de productos:"); // Encabezado en consola

// Bucle for para iterar sobre el array de objetos
for (let i = 0; i < productos.length; i++) { // Recorre el array
    let producto = productos[i]; // Obtiene el objeto actual
    // Accede a las propiedades del objeto actual
    console.log("Producto: " + producto.nombre + ", Precio: $" + producto.precio); // Imprime los detalles
}

alert("La lista de productos se ha impreso en la consola (F12)."); // Avisar al usuario