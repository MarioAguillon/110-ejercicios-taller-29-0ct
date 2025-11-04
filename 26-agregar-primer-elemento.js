let animales = ["Perro", "Gato", "Pez"]; // Array inicial de prueba
alert("Array original: " + animales.join(", ")); // Muestra el array inicial

let nuevoAnimal = prompt("Ingrese el nuevo animal para agregar al inicio:"); // Solicita el nuevo elemento
animales.unshift(nuevoAnimal); // Usa .unshift() para añadir al inicio

alert("Elemento agregado: " + nuevoAnimal + // Confirma el elemento agregado
      "\nNuevo Array: " + animales.join(", ")); // Muestra el array resultante