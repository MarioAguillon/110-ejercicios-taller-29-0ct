// Definición de la Clase Contador
class Contador { // Clase Contador
    constructor(inicio = 0) { // Constructor: permite iniciar con un valor o por defecto 0
        this.valor = inicio; // Propiedad interna que guarda el valor actual
    }

    // Método para incrementar el valor en 1
    incrementar() {
        this.valor++; // Aumenta el valor
    }

    // Método para obtener el valor actual
    obtenerValor() {
        return this.valor; // Devuelve el estado actual
    }

    // Método para resetear el contador a 0
    resetear() {
        this.valor = 0; // Vuelve a cero
    }
}

let contador = new Contador(5); // Inicia el contador en 5

alert("Valor inicial: " + contador.obtenerValor()); // Muestra 5

contador.incrementar(); // Llama a incrementar (valor = 6)
contador.incrementar(); // Llama a incrementar (valor = 7)

alert("Valor después de incrementar: " + contador.obtenerValor()); // Muestra 7

contador.resetear(); // Llama a resetear (valor = 0)

alert("Valor después de resetear: " + contador.obtenerValor()); // Muestra 0