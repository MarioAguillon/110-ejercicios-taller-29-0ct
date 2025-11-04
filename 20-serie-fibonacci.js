let n = parseInt(prompt("Ingrese la cantidad de términos de Fibonacci que desea ver:")); // Solicita la cantidad de términos

if (isNaN(n) || n <= 0) { // Valida si la entrada es un entero positivo
    alert("Por favor, ingrese un número entero positivo válido."); // Muestra error
} else {
    let a = 0; // Primer término de la serie
    let b = 1; // Segundo término de la serie
    let siguiente; // Variable para el siguiente término
    let serie = "Serie Fibonacci: "; // String para almacenar la serie completa

    for (let i = 1; i <= n; i++) { // Bucle que se repite N veces
        serie += a + (i < n ? ", " : ""); // Agrega el término actual al string (con coma si no es el último)

        siguiente = a + b; // Calcula el siguiente término (suma de los dos anteriores)
        a = b; // Actualiza 'a' al valor anterior de 'b'
        b = siguiente; // Actualiza 'b' al nuevo término calculado
    }

    console.log(serie); // Imprime la serie completa en la consola
    alert("La serie de Fibonacci ha sido impresa en la consola (F12)."); // Avisa al usuario
}