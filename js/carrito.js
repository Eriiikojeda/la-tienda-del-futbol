import {
    obtenerCarrito,
    guardarCarrito,
    vaciarCarrito as limpiarCarritoStorage
} from "./storage.js";

fetch("../data/productos.json")
    .then(response => response.json())
    .then(productos => {

        const carrito = obtenerCarrito();

        carrito.forEach(item => {
            if (!item.cantidad) {
                item.cantidad = 1;
            }
        });

        guardarCarrito(carrito);

        const contenedor = document.getElementById("contenedor-carrito");
        const totalElemento = document.getElementById("total-carrito");

        contenedor.innerHTML = "";

        let total = 0;

        if (carrito.length === 0) {

            contenedor.innerHTML = `
                <p class="carrito-vacio">
                    Tu carrito está vacío. ¡Explorá nuestros productos!
                </p>
            `;

        } else {

            carrito.forEach(item => {

                const producto = productos.find(p => p.id === item.id);

                if (producto) {

                    const elemento = document.createElement("div");
                    elemento.classList.add("tarjeta-carrito");

                    elemento.innerHTML = `
                        <img src="../${producto.imagen}"
                             alt="${producto.nombre}" 
                             class="imagen-carrito">

                        <div class="info-carrito">

                            <h3>${producto.nombre}</h3>

                            <p>
                                Precio unitario: 
                                $${producto.precio.toLocaleString("es-AR")}
                            </p>

                            <div class="controles-carrito">

                                <button onclick="cambiarCantidad(${item.id}, -1)">−</button>

                                <span>${item.cantidad}</span>

                                <button onclick="cambiarCantidad(${item.id}, 1)">+</button>

                                <button class="eliminar-carrito" onclick="eliminarDelCarrito(${item.id})">
                                    Eliminar
                                </button>

                            </div>

                            <p class="subtotal-carrito">
                                Subtotal: 
                                $${(producto.precio * item.cantidad).toLocaleString("es-AR")}
                            </p>

                        </div>
                    `;

                    contenedor.appendChild(elemento);

                    total += producto.precio * item.cantidad;
                }
            });
        }

        totalElemento.textContent = "Total: $" + total.toLocaleString("es-AR");

    })
    .catch(error => {
        console.error("Error al cargar el carrito:", error);
    });


function eliminarDelCarrito(id) {

    let carrito = obtenerCarrito();

    carrito = carrito.filter(item => item.id !== id);

    guardarCarrito(carrito);

    location.reload();
}


function vaciarCarrito() {

    limpiarCarritoStorage();

    location.reload();
}


function cambiarCantidad(id, cambio) {

    let carrito = obtenerCarrito();
    const producto = carrito.find(item => item.id === id);

    if (producto) {

        producto.cantidad += cambio;

        if (producto.cantidad <= 0) {
            carrito = carrito.filter(item => item.id !== id);
        }
    }

    guardarCarrito(carrito);

    location.reload();
}

window.cambiarCantidad = cambiarCantidad;
window.eliminarDelCarrito = eliminarDelCarrito;
window.vaciarCarrito = vaciarCarrito;