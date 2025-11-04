let productos = [ // Array de objetos desordenados por precio
    { nombre: "Teclado", precio: 50 },
    { nombre: "Mouse", precio: 20 },
    { nombre: "Monitor", precio: 300 }
];

// Función comparadora para .sort() (a, b) => a.precio - b.precio
productos.sort((a, b) => a.precio - b.precio); // Ordena de menor a mayor precio

console.log("Productos ordenados por precio ascendente:", productos); // Muestra el array ordenado

alert("Productos ordenados por precio. Revisa la consola (F12)."); // Avisar al usuario