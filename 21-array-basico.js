let nombres = []; // Crea un array vacío para almacenar los nombres

// Bucle para pedir y almacenar 5 nombres
for (let i = 0; i < 5; i++) { // Itera 5 veces (índices 0 a 4)
    let nombre = prompt("Ingrese el nombre de la persona #" + (i + 1) + ":"); // Solicita el nombre
    nombres.push(nombre); // Agrega el nombre al final del array usando .push()
}

console.log("Los nombres almacenados son:"); // Encabezado en la consola

// Bucle para recorrer el array e imprimir cada nombre
for (let i = 0; i < nombres.length; i++) { // Itera desde 0 hasta la longitud del array - 1
    console.log("Posición " + i + ": " + nombres[i]); // Imprime el nombre y su índice
}

alert("Revisa la consola (F12) para ver la lista de nombres."); // Avisa al usuario