// Función para crear y devolver un objeto Persona
function crearObjetoPersona(nombre, edad) { // Recibe el nombre y la edad
    // Devuelve un objeto con dos propiedades (nombre y edad)
    return { // Sintaxis de creación de objeto (literal)
        nombre: nombre, // Propiedad nombre con el valor recibido
        edad: edad // Propiedad edad con el valor recibido
    };
}

let nombre = prompt("Ingrese su nombre:"); // Pide el nombre
let edad = parseInt(prompt("Ingrese su edad:")); // Pide la edad

let persona = crearObjetoPersona(nombre, edad); // Llama a la función para crear el objeto

console.log("Objeto creado:", persona); // Muestra el objeto completo en la consola
alert("Se ha creado el objeto Persona. Revisa la consola (F12) para verlo."); // Avisa al usuario