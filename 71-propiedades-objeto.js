// Objeto literal de ejemplo que representa un libro
let libro = { // Crea el objeto
    titulo: "Cien años de soledad", // Propiedad 1
    autor: "Gabriel García Márquez", // Propiedad 2
    anio: 1967 // Propiedad 3
};

// Acceso con notación de punto (la más común)
let tituloLibro = libro.titulo; // Accede a la propiedad 'titulo'

// Acceso con notación de corchetes (útil si el nombre es dinámico o contiene espacios)
let autorLibro = libro["autor"]; // Accede a la propiedad 'autor'

alert("Libro: " + tituloLibro + // Muestra el título
      "\nAutor: " + autorLibro + // Muestra el autor
      "\nAño de publicación: " + libro.anio); // Muestra el año