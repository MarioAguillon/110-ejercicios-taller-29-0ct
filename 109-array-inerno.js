// Definición de la Clase ListaDeTareas
class ListaDeTareas { // Clase para gestionar tareas
    constructor() {
        this.tareas = []; // Array interno para almacenar las tareas
    }

    // Método para agregar una tarea al array interno
    agregarTarea(descripcion) {
        this.tareas.push(descripcion); // Añade la tarea al final del array
        console.log("Tarea agregada: " + descripcion);
    }

    // Método para mostrar todas las tareas
    mostrarTareas() {
        if (this.tareas.length === 0) {
            return "No hay tareas pendientes.";
        }
        return "Tareas: " + this.tareas.join(", "); // Muestra el array interno
    }
}

let miLista = new ListaDeTareas(); // Crea la instancia

miLista.agregarTarea("Comprar pan"); // Llama al método para agregar
miLista.agregarTarea("Estudiar JS"); // Llama al método para agregar

alert(miLista.mostrarTareas()); // Llama al método para mostrar el array