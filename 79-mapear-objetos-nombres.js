let empleados = [ // Array de objetos con nombre y cargo
    { nombre: "Elena", cargo: "Gerente" },
    { nombre: "Mario", cargo: "Analista" },
    { nombre: "Luisa", cargo: "Desarrolladora" }
];

// .map() aplica la función para obtener un nuevo array con el resultado
let soloNombres = empleados.map(empleado => empleado.nombre); // Devuelve solo el valor de la propiedad 'nombre'

alert("Array de objetos completo en consola."); // Mensaje
console.log("Array original:", empleados); // Muestra el array original
alert("Array de solo nombres: " + soloNombres.join(", ")); // Muestra el array transformado