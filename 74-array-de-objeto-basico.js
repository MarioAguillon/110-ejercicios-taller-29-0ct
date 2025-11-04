let estudiantes = [ // Array que contiene 3 objetos
    { nombre: "Laura", edad: 20 }, // Objeto 1
    { nombre: "Pedro", edad: 22 }, // Objeto 2
    { nombre: "Sofía", edad: 21 }  // Objeto 3
];

// Acceder al segundo objeto (índice 1)
let segundoEstudiante = estudiantes[1]; // Accede al objeto en la posición 1 ({ nombre: "Pedro", edad: 22 })

// Acceder a una propiedad de ese objeto
let nombrePedro = segundoEstudiante.nombre; // Accede a la propiedad 'nombre' de Pedro

alert("El segundo estudiante es: " + nombrePedro + " y tiene " + estudiantes[1].edad + " años."); // Muestra la información