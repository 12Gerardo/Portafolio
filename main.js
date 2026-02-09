const nombreUsuario = "12Gerardo";
const urlBase = "https://api.github.com/users/";

function cargarPerfil() {
    const urlPerfil = urlBase + nombreUsuario;
    
    fetch(urlPerfil)
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error("Usuario no encontrado");
            }
            return respuesta.json();
        })
        .then(datos => {
            document.getElementById("foto-perfil").src = datos.avatar_url;
            document.getElementById("foto-perfil").alt = datos.login;
            document.getElementById("nombre-usuario").textContent = datos.name || datos.login;
            document.getElementById("biografia").textContent = datos.bio || "Sin biografía disponible";
            document.getElementById("ubicacion").textContent = "📍 " + (datos.location || "Ubicación no disponible");
        })
        .catch(error => {
            console.error("Error al cargar el perfil:", error);
            document.getElementById("nombre-usuario").textContent = "Error: " + error.message;
        });
}

function cargarProyectos() {
    const urlProyectos = urlBase + nombreUsuario + "/repos?sort=updated&direction=desc&per_page=6&type=owner";
    
    fetch(urlProyectos)
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error("No se pudieron cargar los repositorios");
            }
            return respuesta.json();
        })
        .then(proyectos => {
            const contenedor = document.getElementById("lista-proyectos");
            contenedor.innerHTML = "";
            
            if (proyectos.length === 0) {
                contenedor.innerHTML = "<p>No hay proyectos disponibles</p>";
                return;
            }
            
            proyectos.forEach(proyecto => {
                const tarjeta = document.createElement("div");
                tarjeta.className = "tarjeta-proyecto";
                
                tarjeta.innerHTML = `
                    <h3>${proyecto.name}</h3>
                    <p>${proyecto.description || "Sin descripción disponible"}</p>
                    <a href="${proyecto.html_url}" target="_blank" class="boton-ver-proyecto">
                        Ver Proyecto
                    </a>
                `;
                
                contenedor.appendChild(tarjeta);
            });
        })
        .catch(error => {
            console.error("Error al cargar proyectos:", error);
            document.getElementById("lista-proyectos").innerHTML = `<p>Error: ${error.message}</p>`;
        });
}

function cargarSeguidores() {
    const urlSeguidores = urlBase + nombreUsuario + "/followers?per_page=5";
    
    fetch(urlSeguidores)
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error("No se pudieron cargar los seguidores");
            }
            return respuesta.json();
        })
        .then(seguidores => {
            const contenedor = document.getElementById("lista-seguidores");
            contenedor.innerHTML = "";
            
            if (seguidores.length === 0) {
                contenedor.innerHTML = "<p>No hay seguidores aún</p>";
                return;
            }
            
            seguidores.forEach(seguidor => {
                const imagen = document.createElement("img");
                imagen.src = seguidor.avatar_url;
                imagen.alt = seguidor.login;
                imagen.className = "foto-seguidor";
                imagen.title = seguidor.login;
                
                contenedor.appendChild(imagen);
            });
        })
        .catch(error => {
            console.error("Error al cargar seguidores:", error);
            document.getElementById("lista-seguidores").innerHTML = `<p>Error: ${error.message}</p>`;
        });
}

window.addEventListener("load", function() {
    cargarPerfil();
    cargarProyectos();
    cargarSeguidores();
});