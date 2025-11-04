// Definición de la Clase Coche
class Coche { // Clase Coche
    constructor(marca, modelo) { // Constructor para las propiedades
        this.marca = marca; // Propiedad marca
        this.modelo = modelo; // Propiedad modelo
    }

    // Método que describe el coche (función dentro de la clase)
    mostrarDescripcion() { // El método se llama 'mostrarDescripcion'
        // Usa 'this' para acceder a las propiedades de la instancia
        return "Este coche es un " + this.marca + " modelo " + this.modelo + "."; // Retorna una descripción
    }
}

let miCoche = new Coche("Renault", "Clio"); // Instancia de la clase

alert(miCoche.mostrarDescripcion()); // Llama al método y muestra la descripción