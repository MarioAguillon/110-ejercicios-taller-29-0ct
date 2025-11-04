let meses = ["Enero", "Febrero", "Marzo", "Abril"]; // Array inicial de prueba
alert("Array original: " + meses.join(", ")); // Muestra el array inicial

let primerElemento = meses.shift(); // Usa .shift() para quitar el primer elemento

alert("Elemento eliminado: " + primerElemento + // Muestra el elemento que se quitó
      "\nNuevo Array: " + meses.join(", ")); // Muestra el array resultante
      