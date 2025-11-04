let usuarios = [ // Array de objetos
    { id: "u001", email: "a@mail.com" },
    { id: "u002", email: "b@mail.com" },
    { id: "u003", email: "c@mail.com" }
];

let idBuscado = "u002"; // El ID que queremos encontrar

// .find() es la función ideal: busca el primer objeto que cumpla la condición
let usuarioEncontrado = usuarios.find(function(usuario) { // Itera sobre el array
    return usuario.id === idBuscado; // Condición: devuelve el objeto si su id coincide
});

if (usuarioEncontrado) { // Si .find() devuelve un objeto (no undefined)
    alert("Usuario encontrado. Email: " + usuarioEncontrado.email); // Muestra la propiedad email
} else {
    alert("Usuario con ID " + idBuscado + " no encontrado."); // Mensaje si no se encuentra
}