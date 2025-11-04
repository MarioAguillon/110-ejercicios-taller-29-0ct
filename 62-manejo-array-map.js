// Función que modifica un array de nombres usando .map()
function agregarPrefijo(nombres) { // Recibe el array de nombres
    // .map() itera y devuelve un nuevo array con el resultado de la función
    let nombresPrefijados = nombres.map(nombre => "Sr. " + nombre); // Agrega el prefijo "Sr. " a cada nombre
    return nombresPrefijados; // Devuelve el nuevo array
}

let listaNombres = ["Juan", "Ana", "Carlos"]; // Array de prueba
let listaPrefijada = agregarPrefijo(listaNombres); // Llama a la función

alert("Lista original: " + listaNombres.join(", ")); // Muestra la lista original
alert("Lista prefijada: " + listaPrefijada.join(", ")); // Muestra la lista con el prefijo