  
// Función para crear un input de texto dentro del contenedor
function crear() {
    // Obtiene el contenedor donde se insertará la caja
    const contenedor = document.getElementById("contenedor");
    if (!contenedor) return; // Si no existe el contenedor, salir de la función

    // Crea un input de tipo texto
    const caja = document.createElement("input");
    caja.type = "text";                   // Tipo de input
    caja.id = "nombre";                   // ID del input
    caja.value = "Soy una caja de texto"; // Valor inicial

    // Estilos mediante propiedad style (más limpio que setAttribute)
    caja.style.backgroundColor = "#003399";
    caja.style.color = "#ffffff";
    caja.style.padding = "5px";
    caja.style.border = "1px solid #000";
    caja.style.marginTop = "5px";

    // Agrega el input al contenedor
    contenedor.appendChild(caja);
}
