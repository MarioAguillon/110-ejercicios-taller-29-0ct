let colores = ["Rojo", "Verde", "Azul", "Amarillo", "Violeta"]; // Array inicial de 5 colores
alert("Array inicial: " + colores.join(", ")); // Muestra el array de partida

// .splice(indice_inicio, num_elementos_a_eliminar)
let eliminados = colores.splice(2, 1); // Elimina 1 elemento empezando desde el índice 2 ("Azul")

alert("Elemento eliminado: " + eliminados[0] + // Muestra el elemento que fue eliminado
      "\nArray después de eliminar: " + colores.join(", ")); // Muestra el array con un elemento menos

// .splice(indice_inicio, num_elementos_a_eliminar, nuevo_elemento1, nuevo_elemento2...)
colores.splice(2, 0, "Negro", "Blanco"); // Inserta "Negro" y "Blanco" en el índice 2 sin eliminar nada (0)

alert("Array después de insertar: " + colores.join(", ")); // Muestra el array final con los nuevos elementos