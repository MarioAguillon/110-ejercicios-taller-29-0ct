let lista1 = [1, 2, 3]; // Primer array de prueba
let lista2 = [4, 5, 6]; // Segundo array de prueba

// .concat() crea un nuevo array que contiene los elementos de ambas listas
let listaCompleta = lista1.concat(lista2); // Une los dos arrays

alert("Lista 1: [" + lista1.join(", ") + "]"); // Muestra la primera lista
alert("Lista 2: [" + lista2.join(", ") + "]"); // Muestra la segunda lista
alert("Lista Completa (Concatenada): [" + listaCompleta.join(", ") + "]"); // Muestra el resultado