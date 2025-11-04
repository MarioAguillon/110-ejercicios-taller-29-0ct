let base = parseFloat(prompt("Ingrese la base (el número que se va a multiplicar):")); // Pedir la base
let exponente = parseInt(prompt("Ingrese el exponente (las veces que se va a multiplicar):")); // Pedir el exponente
let resultado = 1; // Inicializar el resultado de la potencia en 1 (es el neutro de la multiplicación)

if (isNaN(base) || isNaN(exponente)) { // Validar que ambas entradas sean números
    alert("Error: Por favor, ingrese valores numéricos válidos."); // Mostrar error si hay entradas no válidas
} else {
    // Un bucle for simple para multiplicar la base por sí misma el número de veces del exponente
    for (let i = 0; i < exponente; i++) { // El bucle corre 'exponente' veces
        resultado *= base; // Multiplicar el resultado actual por la base (ej: 2 * 2 * 2...)
    }
    
    // Manejo del caso especial: exponente 0
    if (exponente === 0) { // Si el exponente es 0, el resultado siempre es 1
        resultado = 1; // Asignar 1 para exponente 0
    }
    
    alert("El resultado de " + base + " elevado a " + exponente + " es: " + resultado); // Mostrar el resultado final
}