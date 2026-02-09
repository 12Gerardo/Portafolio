// Coordenadas del territorio
const latTerritorio = 21.074024312770554
const lngTerritorio = -98.42200875393311

// Punto central del mapa
const centroMapa = [latTerritorio, lngTerritorio]

// Crear mapa
let mapaInteractivo = L.map('contenedorMapa')
mapaInteractivo.setView(centroMapa, 18)

// Capa base OpenStreetMap
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(mapaInteractivo)

// Marcador de la casa
let marcadorCasa = L.marker(centroMapa)
marcadorCasa.addTo(mapaInteractivo)

marcadorCasa.bindPopup(
    "<b>Mi ubicación</b><br>" +
    "Latitud: " + latTerritorio + "<br>" +
    "Longitud: " + lngTerritorio
).openPopup()

// Polígono que delimita el domicilio
let perimetroCasa = L.polygon([
    [latTerritorio + 0.00004, lngTerritorio - 0.00007], // superior izquierda
    [latTerritorio + 0.00004, lngTerritorio + 0.00007], // superior derecha
    [latTerritorio - 0.00004, lngTerritorio + 0.00007], // inferior derecha
    [latTerritorio - 0.00004, lngTerritorio - 0.00007]  // inferior izquierda
], {
    color: 'red',
    fillColor: '#ff4d4d',
    fillOpacity: 0.45
}).addTo(mapaInteractivo)

// Evento al hacer clic en el polígono
perimetroCasa.on('click', () => {
    perimetroCasa.bindPopup(
        "<b>Perímetro del domicilio</b><br>" +
        "Zona delimitada correspondiente a mi territorio."
    ).openPopup()
})
