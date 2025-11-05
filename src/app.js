import { construirIndiceBusqueda, crearCatalogo, gestionarPlaylits, reproducirCancion } from "./ejercicio/bibliotecaMusical";

//Demostracion Ejercicio 1

const catalogo = crearCatalogo();
console.log(`Catálogo creado con ${catalogo.size} canciones`);


//Demostracion Ejercicio 2

try {
    let cancion = reproducirCancion(1);
    console.log(`Reproduciendo: ${cancion.titulo} - ${cancion.artista}`);
    console.log(`Total reproducciones: ${cancion.reproducciones}`);
    cancion=reproducirCancion(1); // Segunda reproducción
    console.log(`Total reproducciones: ${cancion.reproducciones}`);
    reproducirCancion(999); // ID que no existe
} catch (error) {
    console.error(`Error: ${error.message}`);
}


// Demostracion Ejercicio 3

const playlists = gestionarPlaylits();
// Crear playlists
playlists.crear("Rock Classics");
playlists.crear("Favoritas");
// Agregar canciones
playlists.agregar("Rock Classics", 1); // Bohemian Rhapsody
playlists.agregar("Rock Classics", 3); // Stairway to Heaven
playlists.agregar("Rock Classics", 6); // Hotel California
playlists.agregar("Favoritas", 1);
playlists.agregar("Favoritas", 2);
// Listar playlists
console.log("Playlists disponibles:", playlists.listar());
// Obtener canciones de una playlist
const misRocks = playlists.obtener("Rock Classics");
console.log(`\nPlaylist "Rock Classics" tiene ${misRocks.length}
canciones:`);
misRocks.forEach(cancion => {
console.log(` - ${cancion.titulo} (${cancion.artista})`);
});
// Eliminar canción de playlist
playlists.eliminar("Rock Classics", 1);
const misRocksActualizados = playlists.obtener("Rock Classics");
console.log(`\nDespués de eliminar, quedan ${misRocksActualizados.length} canciones`);

//Ejercicio 4
const indice = construirIndiceBusqueda();
console.log(`Índice construido con ${indice.size} términos únicos`);
console.log(`El término "rock" aparece en ${indice.get("rock").size}
canciones`);
console.log(`El término "queen" aparece en ${indice.get("queen").size}
canciones`);

