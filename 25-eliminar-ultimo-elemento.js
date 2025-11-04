let colores = ["Rojo", "Verde", "Azul", "Amarillo"]; // Array inicial de prueba
alert("Array original: " + colores.join(", ")); // Muestra el array inicial

let elementoEliminado = colores.pop(); // Usa .pop() para quitar el último elemento

alert("Elemento eliminado: " + elementoEliminado + // Muestra el elemento que se quitó
      "\nNuevo Array: " + colores.join(", ")); // Muestra el array resultante