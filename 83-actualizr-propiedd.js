let contadorObjeto = { // Objeto con una propiedad contable
    valor: 0, // Propiedad inicializada en 0

    // Método para aumentar el valor en 1
    incrementar: function() { // Define el método
        this.valor++; // Usa 'this' para acceder y modificar la propiedad 'valor'
        console.log("Nuevo valor: " + this.valor); // Muestra el valor actualizado
    },

    // Método para obtener el valor actual
    obtenerValor: function() { // Define el método
        return this.valor; // Devuelve el valor actual
    }
};

contadorObjeto.incrementar(); // Llama al método (valor pasa a 1)
contadorObjeto.incrementar(); // Llama al método (valor pasa a 2)
contadorObjecto.incrementar(); // Llama al método (valor pasa a 3)

alert("Valor final del contador: " + contadorObjeto.obtenerValor()); // Muestra 3