import { obtenerCarrito, guardarCarrito } from "./storage.js";
import { mostrarProductos } from "./ui.js";
let productosDisponibles = []
let categoriaSeleccionada = "todos";

function filtrarProductos() {

    const texto = document.getElementById("buscador-productos").value.toLowerCase();

    const productosFiltrados = productosDisponibles.filter(producto => {

        const coincideCategoria =
            categoriaSeleccionada === "todos" ||
            producto.categoria === categoriaSeleccionada;

        const coincideBusqueda =
            producto.nombre.toLowerCase().includes(texto) ||
            producto.descripcion.toLowerCase().includes(texto);

        return coincideCategoria && coincideBusqueda;
    });

    mostrarProductos(productosFiltrados);
}
fetch("data/productos.json")
    .then(response => response.json())
    .then(productos => {

        productosDisponibles = productos;

        mostrarProductos(productos);

    })
    .catch(error => {
        console.error("Error al cargar los productos:", error);
    });
document.querySelectorAll(".filtro").forEach(boton => {

    boton.addEventListener("click", () => {

        categoriaSeleccionada = boton.dataset.categoria;

        document.querySelectorAll(".filtro").forEach(b => {
            b.classList.remove("activo");
        });

        boton.classList.add("activo");

        filtrarProductos();
    });
});

document.getElementById("buscador-productos").addEventListener("input", filtrarProductos);

function agregarAlCarrito(id) {

let carrito = obtenerCarrito();
const productoExistente = carrito.find(item => item.id === id);

if (productoExistente) {
    productoExistente.cantidad++;
} else {
    carrito.push({
        id: id,
        cantidad: 1
    });
}
    guardarCarrito(carrito);
    actualizarMiniCarrito();
    miniCarrito.hidden = false

    alert("Producto agregado al carrito");
}


const botonMiniCarrito = document.getElementById("boton-mini-carrito");
const miniCarrito = document.getElementById("mini-carrito");

botonMiniCarrito.addEventListener("click", (event) => {
    event.preventDefault();
    actualizarMiniCarrito();
    miniCarrito.hidden = !miniCarrito.hidden;

});

function actualizarMiniCarrito() {

    const carrito = obtenerCarrito();
    const contenedor = document.getElementById("contenido-mini-carrito");
    const totalElemento = document.getElementById("total-mini-carrito");

    contenedor.innerHTML = "";

    let total = 0;

    if (carrito.length === 0) {
        contenedor.textContent = "Tu carrito está vacío.";
    } else {

        carrito.forEach(item => {

            const producto = productosDisponibles.find(p => p.id === item.id);

            if (producto) {
                const linea = document.createElement("div");

        linea.classList.add("producto-mini-carrito");

        linea.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" class="imagen-mini-carrito">

            <div class="info-mini-carrito">
            <span>${producto.nombre}</span>
            <span>Cantidad: ${item.cantidad}</span>

            <div class="controles-mini-carrito">
                <button onclick="cambiarCantidad(${item.id}, -1)">−</button>
                <button onclick="cambiarCantidad(${item.id}, 1)">+</button>
                <button onclick="eliminarDelCarrito(${item.id})">Eliminar</button>
            </div>
        </div>
`;
            contenedor.appendChild(linea);

            total += producto.precio * item.cantidad;
            }
        });
    }

    totalElemento.textContent = "Total: $" + total.toLocaleString("es-AR");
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

    actualizarMiniCarrito();
}

function eliminarDelCarrito(id) {

    let carrito = obtenerCarrito();

    carrito = carrito.filter(item => item.id !== id);

    guardarCarrito(carrito);

    actualizarMiniCarrito();
}
const botonCerrarMiniCarrito = document.getElementById("cerrar-mini-carrito");

botonCerrarMiniCarrito.addEventListener("click", () => {
    miniCarrito.hidden = true;
});

 window.agregarAlCarrito = agregarAlCarrito;
 window.cambiarCantidad = cambiarCantidad;
 window.eliminarDelCarrito = eliminarDelCarrito;
