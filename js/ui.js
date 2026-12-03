export function mostrarProductos(productos) {

    const contenedor = document.getElementById("contenedor-productos");

    contenedor.innerHTML = "";
    if (productos.length === 0) {
    contenedor.innerHTML = "<p class='sin-resultados'>No encontramos resultados. Probá con otro equipo o categoría.</p>";
    return;
}

    productos.forEach(producto => {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("producto");

        tarjeta.innerHTML = `
            <div class="contenedor-giro">
                <div class="imagen-giro">
                    <img class="frente" src="${producto.imagen}" alt="${producto.nombre}">
                    <img class="dorso" src="${producto.imagenReverso}" alt="${producto.nombre} - dorso">
                </div>
            </div>

            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion}</p>
            <p class="precio">$${producto.precio.toLocaleString("es-AR")}</p>

            <button class="boton-comprar" onclick="agregarAlCarrito(${producto.id})">
                Comprar
            </button>
        `;

        contenedor.appendChild(tarjeta);
    });
}