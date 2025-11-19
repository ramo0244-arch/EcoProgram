document.addEventListener('DOMContentLoaded', function() {
    // 1. Obtener los elementos del DOM (Botón de informe)
    const boton = document.getElementById('mostrar-ocultar');
    const contenidoInforme = document.getElementById('informe-contenido');

    // 2. Definir la función para alternar la visibilidad del informe
    function alternarVisibilidad() {
        // Toggle (alternar) la clase 'oculto' en el contenido
        contenidoInforme.classList.toggle('oculto');

        // Cambiar el texto del botón según el estado
        if (contenidoInforme.classList.contains('oculto')) {
            boton.textContent = 'Mostrar Justificación Completa';
        } else {
            boton.textContent = 'Ocultar Justificación';
        }
    }

    // 3. Asignar el evento al botón del informe
    if (boton) {
        boton.addEventListener('click', alternarVisibilidad);
    }

    // =============================================
    // =========== NUEVO SCRIPT AÑADIDO ============
    // =============================================

    // 4. Obtener el nuevo botón de "Hacerse Socio"
    const botonSocio = document.getElementById('btn-socio');

    // 5. Asignar un evento al botón de socio
    if (botonSocio) {
        botonSocio.addEventListener('click', function() {
            // Muestra una alerta simple como placeholder
            alert('¡Genial! Gracias por tu interés en unirte a EcoProgram. Próximamente habilitaremos el formulario de registro.');
        });
    }
});