// Definición de la Clase Utilidades
class UtilidadesNumericas { // Clase auxiliar
    // Método Estático: pertenece a la clase y no necesita una instancia para ser llamado
    static esPar(numero) { // Recibe un número
        return numero % 2 === 0; // Verifica si el número es par
    }
    
    // Método Estático para convertir Celcius a Fahrenheit
    static celciusAFahrenheit(celcius) { // Recibe los grados Celcius
        return (celcius * 9 / 5) + 32; // Retorna el valor en Fahrenheit
    }
}

// Llamadas a los métodos estáticos (se usa el nombre de la Clase, no una instancia)
let num1 = 10;
let num2 = 7;
let temperatura = 25;

alert(num1 + " ¿Es par? " + UtilidadesNumericas.esPar(num1)); // true
alert(num2 + " ¿Es par? " + UtilidadesNumericas.esPar(num2)); // false

let fahrenheit = UtilidadesNumericas.celciusAFahrenheit(temperatura); // Llama al conversor
alert(temperatura + "°C son " + fahrenheit + "°F."); // Muestra 77°F