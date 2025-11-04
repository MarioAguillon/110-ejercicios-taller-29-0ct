let ciudades = ["Roma", "París", "Tokio", "Londres", "Sídney"]; // Array de ciudades
console.log("Ciudades y sus índices:"); // Mensaje de encabezado en la consola

// Bucle for que itera desde el índice 0 hasta (longitud - 1)
for (let i = 0; i < ciudades.length; i++) { // El bucle se repite tantas veces como elementos haya
    let ciudadActual = ciudades[i]; // Accede al elemento usando el índice [i]
    console.log("Índice " + i + ": " + ciudadActual); // Imprime el índice y el valor del elemento
}

alert("Revisa la consola (F12) para ver las ciudades con sus índices."); // Avisa al usuario