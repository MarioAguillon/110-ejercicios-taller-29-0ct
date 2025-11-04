let rectangulo = { // Objeto 'rectangulo'
    base: 10, // Propiedad: longitud de la base
    altura: 5, // Propiedad: longitud de la altura

    // Método para calcular el área
    calcularArea: function() { // Función 'calcularArea'
        // Fórmula del área: base * altura
        return this.base * this.altura; // Devuelve el cálculo usando 'this'
    }
};

let area = rectangulo.calcularArea(); // Ejecuta el método y guarda el resultado

alert("Base: " + rectangulo.base + ", Altura: " + rectangulo.altura); // Muestra las propiedades
alert("El área del rectángulo es: " + area); // Muestra el resultado del cálculo