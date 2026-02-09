// URL de la API de Dragon Ball
const urlApi = "https://dragonball-api.com/api/characters";

// Función principal que se ejecuta al dar clic en el botón
const cargarPersonajes = () => {

    // Usamos fetch para pedir los datos a la API
    fetch(urlApi)
        .then(respuesta => respuesta.json()) // Convertimos la respuesta a JSON
        .then(data => {

            // La API devuelve los personajes dentro de "items"
            const personajes = data.items;

            console.log("Personajes recibidos:", personajes);

            // Llamamos a la función que los mostrará en pantalla
            mostrarPersonajes(personajes);
        })
        .catch(error => {
            console.error("Error al cargar los datos:", error);
            alert("Ocurrió un error, revisa la consola.");
        });
};

// Función que crea las tarjetas en el HTML
const mostrarPersonajes = (personajes) => {

    // Seleccionamos el contenedor del HTML
    const contenedor = document.getElementById("contenedor-personajes");

    // Limpiamos el contenido anterior
    contenedor.innerHTML = "";

    // Recorremos cada personaje
    personajes.forEach(personaje => {

        // Creamos un div para la tarjeta
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("practice-card");

        // Insertamos el contenido usando template strings
        tarjeta.innerHTML = `
            <img src="${personaje.image}" alt="${personaje.name}" 
                 style="width:100%; height:300px; object-fit:contain;">
            
            <h3 class="practice-title">${personaje.name}</h3>
            
            <p class="practice-description">${personaje.description || "Sin descripción"}</p>
            
            <p><strong>Ki:</strong> ${personaje.ki}</p>
            <p><strong>Raza:</strong> ${personaje.race}</p>
            <p><strong>Género:</strong> ${personaje.gender}</p>
        `;

        // Agregamos la tarjeta al contenedor
        contenedor.appendChild(tarjeta);
    });
};
