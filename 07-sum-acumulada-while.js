let sumaTotal = 0; // Inicializar la variable acumuladora en cero
let numero; // Declarar la variable para guardar la entrada

do {
    // Solicitar un número y convertirlo a flotante para manejar decimales
    let input = prompt("Ingrese un número (o ingrese 0 para terminar y mostrar la suma):"); // Pedir entrada
    numero = parseFloat(input); // Convertir la entrada a número

    // Comprobar si la entrada es un número válido y no es NaN
    if (!isNaN(numero)) { // Verificar si la entrada es numérica
        sumaTotal += numero; // Acumular el número a la suma total
    } else if (input !== null && input !== "") { // Manejar entradas no numéricas (excepto si presiona Cancelar o Enter vacío)
        alert("Entrada inválida. Por favor, ingrese solo números."); // Avisar al usuario de la entrada incorrecta
    }

} while (numero !== 0); // El bucle se repite mientras el número ingresado no sea cero

alert("La suma total de los números ingresados es: " + sumaTotal.toFixed(2)); // Mostrar el resultado final