let items = [ // Array de objetos con precios
    { nombre: "A", precio: 10 },
    { nombre: "B", precio: 25 },
    { nombre: "C", precio: 5 }
];

// .reduce() se usa para sumar los precios
let total = items.reduce(function(acumulador, item) { // Función para sumar la propiedad 'precio'
    return acumulador + item.precio; // Suma el precio del objeto actual al acumulador
}, 0); // El valor inicial del acumulador es 0

alert("Los precios de los ítems son: 10, 25, 5"); // Mostrar los datos iniciales
alert("El costo total de todos los ítems es: " + total); // Muestra la suma total (40)