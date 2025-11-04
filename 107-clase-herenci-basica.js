// Clase Padre (Base)
class Vehiculo { // Clase principal
    constructor(ruedas) { // Constructor base
        this.ruedas = ruedas; // Propiedad común
    }

    mover() { // Método común
        return "El vehículo se está moviendo."; // Retorna una acción genérica
    }
}

// Clase Hija que hereda de Vehiculo
class Carro extends Vehiculo { // 'extends Vehiculo' establece la herencia
    constructor(marca) { // Constructor específico para Carro
        super(4); // Llama al constructor del Padre, asignando '4' a 'ruedas'
        this.marca = marca; // Propiedad específica
    }

    // Método específico de Carro
    tocarBocina() {
        return "¡Pipí!"; // Acción específica
    }
}

let miCarro = new Carro("Toyota"); // Instancia de la Clase Hija

alert("Ruedas del carro: " + miCarro.ruedas); // Muestra 4 (heredado del Padre)
alert(miCarro.mover()); // Llama al método heredado del Padre
alert(miCarro.tocarBocina()); // Llama al método propio del Carro