// Objeto literal de ejemplo que representa un coche
let coche = { // Crea el objeto
    marca: "Toyota", // Marca inicial
    modelo: "Corolla", // Modelo inicial
    anio: 2010 // Año inicial
};

alert("Coche original: " + coche.marca + " " + coche.modelo + " (" + coche.anio + ")"); // Muestra el estado inicial

// Modificación de propiedades
coche.anio = 2023; // Modifica el valor de la propiedad 'anio'
coche["modelo"] = "Yaris"; // Modifica el valor de la propiedad 'modelo'

alert("Coche modificado: " + coche.marca + " " + coche.modelo + " (" + coche.anio + ")"); // Muestra el estado final