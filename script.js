// ** script.js **

document.addEventListener('DOMContentLoaded', function() {
    // 1. Array de productos en oferta
    // Estructura: [Nombre del Producto, Porcentaje de Descuento, Clase CSS para la tarjeta]
    const ofertas = [
        {
            nombre: "Una docena de Pizzetas",
            descuento: "15% OFF",
            categoriaId: "piz-doc"
        },
        {
            nombre: "",
            descuento: "TODOS LOS ESCABECHE al mismo precio !!!",
            categoriaId: "escabeches"
        },
        {
            nombre: "",
            descuento: "LOS ACEITES SABORIZADOS al mismo precio !!!",
            categoriaId: "aceites-1"
        }
    ];

    let indiceActual = 0;
    const callout = document.querySelector('.discount-callout'); // El elemento del encabezado
    
    // Función para actualizar el texto de la oferta
    function actualizarOferta() {
        const ofertaActual = ofertas[indiceActual];
        
        // 1. Actualizar el texto del callout en el encabezado
        callout.innerHTML = `
            ¡Oferta Especial! <br>${ofertaActual.nombre}<span class="discount-price">${ofertaActual.descuento}</span>
        `;
        
        // 2. (Opcional pero útil) Resaltar la tarjeta del producto actual
        
        // Remover la clase de resaltado de cualquier tarjeta previa
        document.querySelectorAll('.product-card').forEach(card => {
            card.classList.remove('highlight-offer');
        });

        // Agregar la clase de resaltado al producto de la oferta actual (si existe)
        const tarjetaProducto = document.getElementById(ofertaActual.categoriaId);
        if (tarjetaProducto) {
            tarjetaProducto.classList.add('highlight-offer');
        }

        // Mover al siguiente índice, volviendo a 0 si llega al final del array
        indiceActual = (indiceActual + 1) % ofertas.length;
    }

    // Ejecutar la función inmediatamente al cargar
    actualizarOferta();

    // Establecer el intervalo: cambiar la oferta cada 5000 milisegundos (5 segundos)
    setInterval(actualizarOferta, 5000); 

});