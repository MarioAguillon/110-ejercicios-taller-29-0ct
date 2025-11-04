let fechaActual = new Date(); // Crea una nueva instancia del objeto Date (fecha y hora actuales)

// Métodos para obtener componentes específicos de la fecha
let anio = fechaActual.getFullYear(); // Obtiene el año (ej: 2024)
let mes = fechaActual.getMonth() + 1; // Obtiene el mes (0=Enero, 11=Diciembre, por eso se suma 1)
let dia = fechaActual.getDate(); // Obtiene el día del mes

// Método simple para formatear a string local (depende de la configuración del navegador)
let fechaFormateada = fechaActual.toLocaleDateString(); // Formato de fecha local (ej: 29/10/2025)

alert("Fecha completa actual: " + fechaActual); // Muestra la fecha y hora completas
alert("Hoy es: " + dia + "/" + mes + "/" + anio); // Muestra la fecha con formato manual
alert("Formato local: " + fechaFormateada); // Muestra el formato local