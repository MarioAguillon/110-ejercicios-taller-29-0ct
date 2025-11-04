// Clase Padre: Empleado
class Empleado { // Clase base
    constructor(nombre, salarioBase) { // Constructor del padre
        this.nombre = nombre;
        this.salarioBase = salarioBase;
    }

    // Método común
    obtenerSalarioAnual() {
        return this.salarioBase * 12; // Retorna el salario anual
    }
}

// Clase Hija: Gerente
class Gerente extends Empleado { // Hereda de Empleado
    constructor(nombre, salarioBase, bono) {
        super(nombre, salarioBase); // Llama al constructor del padre
        this.bono = bono; // Propiedad específica de Gerente
    }

    // Método propio de la clase Gerente
    obtenerSalarioTotal() {
        // Usa la propiedad heredada y la propia
        return this.obtenerSalarioAnual() + this.bono; // Salario anual más bono
    }
}

let gerente = new Gerente("Ana", 50000, 10000); // Instancia del Gerente

alert("Salario anual de Ana (heredado): $" + gerente.obtenerSalarioAnual()); // Salario anual (600,000)
alert("Salario total con bono (propio): $" + gerente.obtenerSalarioTotal()); // Salario total (610,000)