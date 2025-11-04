// Definición de la función que recibe dos parámetros: num1 y num2
function sumar(num1, num2) { // 'num1' y 'num2' son los parámetros (inputs)
    let resultado = num1 + num2; // Realiza la suma
    return resultado; // 'return' devuelve el valor de la función como output
}

// Llamadas a la función y almacenamiento del resultado
let resultado1 = sumar(10, 5); // Llama a la función con los valores 10 y 5
let resultado2 = sumar(25.5, 1.5); // Llama con otros valores

alert("10 + 5 = " + resultado1); // Muestra el primer resultado (15)
alert("25.5 + 1.5 = " + resultado2); // Muestra el segundo resultado (27)