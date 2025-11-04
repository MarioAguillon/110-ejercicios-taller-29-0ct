// Definición de la Clase Rectángulo
class Rectangulo { // Clase Rectangulo
    constructor(base, altura) { // Constructor que recibe base y altura
        this.base = base; // Propiedad base
        this.altura = altura; // Propiedad altura
    }

    // Método que calcula el área (base * altura)
    calcularArea() { // El método se llama 'calcularArea'
        return this.base * this.altura; // Realiza el cálculo usando 'this'
    }
}

let miRectangulo = new Rectangulo(8, 4); // Instancia con base 8 y altura 4

alert("Base: " + miRectangulo.base + ", Altura: " + miRectangulo.altura); // Muestra las propiedades
alert("El área del rectángulo es: " + miRectangulo.calcularArea()); // Llama al método y muestra 32