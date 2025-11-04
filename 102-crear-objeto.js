// Definición de la Clase (el molde)
class Animal { // Nombre de la Clase: Animal
    // El constructor se llama al crear un nuevo objeto (new Animal(...))
    constructor(nombre, especie) { // Define las propiedades iniciales que recibirá
        this.nombre = nombre; // Asigna la propiedad 'nombre' a la instancia
        this.especie = especie; // Asigna la propiedad 'especie' a la instancia
    }
}

// Creación de objetos (instancias) a partir de la Clase
let perro = new Animal("Max", "Canino"); // Primera instancia
let gato = new Animal("Luna", "Felino"); // Segunda instancia

alert("Animal 1: " + perro.nombre + " (" + perro.especie + ")"); // Muestra el objeto perro
alert("Animal 2: " + gato.nombre + " (" + gato.especie + ")"); // Muestra el objeto gato