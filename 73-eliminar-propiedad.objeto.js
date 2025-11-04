let coche = { // Objeto inicial con tres propiedades
    marca: "Tesla",
    modelo: "Model S",
    color: "Rojo"
};

console.log("Objeto original:", coche); // Mostrar objeto completo en consola

delete coche.color; // Elimina la propiedad 'color' del objeto
// delete coche['color']; // Alternativa usando notación de corchetes

console.log("Objeto modificado (sin color):", coche); // Mostrar objeto después de la eliminación

alert("Propiedad 'color' eliminada. Revisa la consola (F12)."); // Avisar al usuario