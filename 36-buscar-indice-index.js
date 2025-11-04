let ciudades = ["Bogotá", "Medellín", "Cali", "Medellín", "Cartagena"]; // Array de prueba
let ciudadBuscada = "Medellín"; // El elemento que queremos encontrar

// .indexOf() devuelve el índice de la primera coincidencia
let indice = ciudades.indexOf(ciudadBuscada); // Busca la primera posición de "Medellín"

// .lastIndexOf() devuelve el índice de la última coincidencia
let ultimoIndice = ciudades.lastIndexOf(ciudadBuscada); // Busca la última posición de "Medellín"

alert("Array: [" + ciudades.join(", ") + "]"); // Muestra el array
alert("'" + ciudadBuscada + "' se encuentra por primera vez en el índice: " + indice); // Muestra el primer índice (1)
alert("'" + ciudadBuscada + "' se encuentra por última vez en el índice: " + ultimoIndice); // Muestra el último índice (3)

// Si el elemento no existe, .indexOf() devuelve -1
let indiceNoEncontrado = ciudades.indexOf("Barranquilla"); // Busca un elemento que no existe
alert("Barranquilla no está en el array, devuelve: " + indiceNoEncontrado); // Muestra -1