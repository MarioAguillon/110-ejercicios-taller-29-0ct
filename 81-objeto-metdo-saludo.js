let persona = { // Objeto 'persona'
    nombre: "Roberto", // Propiedad
    edad: 35, // Propiedad

    // Método (función dentro del objeto)
    saludar: function() { // Función 'saludar'
        // 'this.nombre' hace referencia a la propiedad 'nombre' dentro de este mismo objeto
        alert("Hola, mi nombre es " + this.nombre + " y tengo " + this.edad + " años."); // Usa las propiedades con 'this'
    }
};

// Llamar al método del objeto
persona.saludar(); // Ejecuta la función 'saludar' dentro del objeto