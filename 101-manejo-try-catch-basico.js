try { // Bloque donde se intenta ejecutar el código potencialmente peligroso
    alert("Intentando ejecutar código..."); // Mensaje antes del error
    
    // Provocar un error intencionalmente (ej: llamar a una función que no existe)
    funcionQueNoExiste(); // Esta línea causará un error (ReferenceError)
    
    alert("Esta línea nunca se ejecutará."); // Esta línea será omitida
    
} catch (error) { // Bloque que se ejecuta SOLO si ocurre una excepción en el bloque try
    console.error("¡Se capturó un error! Detalles:", error.message); // Muestra el error en la consola
    alert("Ocurrió un error, pero el programa continuó."); // Mensaje al usuario
    
} finally { // Bloque opcional que siempre se ejecuta, haya o no error
    alert("El bloque finally se ejecuta SIEMPRE."); // Mensaje de finalización
}

alert("El programa ha finalizado normalmente."); // La ejecución continúa después del try...catch