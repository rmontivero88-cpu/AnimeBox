
// catalogo.js
// Campos nuevos (todos opcionales):
//   fondo        imagen HORIZONTAL (backdrop de TMDB). Acepta URL completa o solo la ruta: "/abc123.jpg"
//   anio         año de estreno
//   clasificacion  "13+", "16+", etc.
//   temporadas   solo para series
// Etiquetas: "anime" -> fila Anime | "animacion" -> fila Animación
window.CATALOGO = [
    
    {
    titulo: "Dragon Ball Z",
    tipo: "serie",
    link: "SERIES/dragon-ball-z.html",
    poster: "https://image.tmdb.org/t/p/original/ogH4r9HsimigseBNLzHn4uVNOxh.jpg",
    fondo: "https://image.tmdb.org/t/p/original/ydf1CeiBLfdxiyNTpskM0802TKl.jpg",
    popularidad: 116,
    sub: "Dob | Lat",
    tags: [ "Acción","Shounen", "Aventura", "Fantasía"]
  }
  // Para agregar más, copia un bloque y cambia los datos.
  // Películas: tipo: "pelicula"
];