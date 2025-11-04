let estudiantes = [ // Array de objetos con nombres y edades
    { nombre: "A", edad: 19 },
    { nombre: "B", edad: 21 },
    { nombre: "C", edad: 20 },
    { nombre: "D", edad: 22 }
];

// .filter() mantiene solo los objetos donde la propiedad 'edad' sea mayor a 20
let mayoresDeVeinte = estudiantes.filter(estudiante => estudiante.edad > 20); // Condición de filtrado

console.log("Estudiantes mayores de 20 años:", mayoresDeVeinte); // Muestra el nuevo array filtrado

alert("Estudiantes filtrados. Revisa la consola (F12)."); // Avisar al usuario