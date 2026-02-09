const urlApi = "http://localhost/cafeteria-web/api/productos.php";

const cargarProductos = () => {

    fetch(urlApi)
        .then(respuesta => respuesta.json())
        .then(data => {

            const productos = data.data.productos;

            console.log("Productos recibidos:", productos);

            mostrarProductos(productos);
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Error al cargar los productos");
        });
};

const mostrarProductos = (productos) => {

    const contenedor = document.getElementById("contenedor-productos");

    contenedor.innerHTML = "";

    productos.forEach(producto => {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("practice-card");

        tarjeta.innerHTML = `
            <img src="${producto.imagen_url}" alt="${producto.nombre}"
                 style="width:100%; height:300px; object-fit:cover;">

            <h3 class="practice-title">${producto.nombre}</h3>

            <p class="practice-description">
                ${producto.descripcion || "Sin descripción"}
            </p>

            <p><strong>Precio:</strong> $${producto.precio_venta}</p>
            <p><strong>Categoría:</strong> ${producto.categoria_nombre}</p>
            <p><strong>Stock:</strong> ${producto.stock}</p>
        `;

        contenedor.appendChild(tarjeta);
    });
};
