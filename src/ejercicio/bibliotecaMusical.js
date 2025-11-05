import { canciones } from "../db/data";

const CATALOGO="catalogo";
const PLAYLISTS="playlists"
const INDICEDEBUSQUEDAS="indiceDeBusquedas"


const subirMapALocalStorage =(clave,map)=>{
    const maptoArray= Array.from(map);
    localStorage.setItem(clave,JSON.stringify(maptoArray));
}

const recuperarMapFromLocalStorage=(clave)=>{
    const data=localStorage.getItem(clave);
    return data? new Map(JSON.parse(data)): new Map;
}


//Primera funcion Ejercicio 1
export const crearCatalogo = () => {
    const map = new Map();
    canciones.forEach(cancion => map.set(cancion.id, 
        {
        ...cancion,
        historialReproduccion: []  
        }
));
    subirMapALocalStorage(CATALOGO,map);
    return map;
};


export const reproducirCancion=(idCancion)=>{
    idCancion= Number(idCancion);
    const catalogo =recuperarMapFromLocalStorage(CATALOGO);
    
    if(!catalogo.has(idCancion)){
        throw new Error(`LA cancion con ID ${idCancion} no existe`);
    }
    const cancion=catalogo.get(idCancion);
    cancion.reproducciones++
    cancion.historialReproduccion.push({
        fecha : new Date().toISOString(),
        timestamp : Date.now()
    });

    subirMapALocalStorage(CATALOGO,catalogo);
    return cancion;
}


export const gestionarPlaylits =()=>{
    const playlists=recuperarMapFromLocalStorage(PLAYLISTS);
    const catalogo=recuperarMapFromLocalStorage(CATALOGO);

    const mapConSets= new Map();

    for (const [nombre,ids] of Object.entries(playlists)){
        mapConSets.set(nombre,new Set(ids));
    }

    const crear=(nombrePlaylist)=>{
        if(mapConSets.has(nombrePlaylist)){
            console.log(`La playlist ${nombrePlaylist} ya está creada`);
            return false;
        };

        mapConSets.set(nombrePlaylist,new Set());
        subirMapALocalStorage(PLAYLISTS,mapConSets);
        return true;
    }

    const agregar=(nombrePlaylist,idCancion)=>{
         if(!mapConSets.has(nombrePlaylist)){
            console.log(`La playlist ${nombrePlaylist} no está creada`);
            return false;
        };

        if(!catalogo.has(idCancion)){
            console.log(`La cancion con id ${idCancion} no se encuentra disponible`);
            return false;
        }
        mapConSets.get(nombrePlaylist).add(idCancion);
        subirMapALocalStorage(PLAYLISTS,mapConSets);

        return true;
    }


    const eliminar=(nombrePlaylist,idCancion)=>{
        if(!mapConSets.has(nombrePlaylist)){
            console.log(`La playlist ${nombrePlaylist} no está creada`);
            return false;
        };

        if(!mapConSets.get(nombrePlaylist).has(idCancion)){
            console.log(`La playlist ${nombrePlaylist} no tiene la cancion`);
            return false;
        }else{
            mapConSets.get(nombrePlaylist).delete(idCancion)
            subirMapALocalStorage(PLAYLISTS,mapConSets);
            return true
        }
    }

    const obtener=(nombrePlaylist)=>{
        if(!mapConSets.has(nombrePlaylist)){
            console.log(`La playlist ${nombrePlaylist} no está creada`);
            return false;
        };

        const arrayCanciones=[]
        const playlist=mapConSets.get(nombrePlaylist);
        for(const id of playlist){
            if(catalogo.has(id)){
                arrayCanciones.push(catalogo.get(id));
            }
        }
        return arrayCanciones;
    }


    const  listar=()=>{
        return Array.from(mapConSets.keys());
    }

    return { crear,agregar,eliminar,obtener,listar };
}

//Parte 3

export const construirIndiceBusqueda = () => {
  const catalogo = recuperarMapFromLocalStorage(CATALOGO);
  const indice = new Map();

  // Recorremos todas las canciones
  for (const [id, cancion] of catalogo.entries()) {        
    // Creamos un array con todos los términos relevantes
    const campos = [
      cancion.titulo,
      cancion.artista,
      cancion.album,
      cancion.genero,
      String(cancion.año)
    ];

    // Separamos las palabras (por espacios)
    const palabras = campos
      .flatMap(campo => campo.toLowerCase().split(" "));

    // Añadimos cada palabra al índice
    for (const palabra of palabras) {
      if (!indice.has(palabra)) {
        indice.set(palabra, new Set());
      }
      indice.get(palabra).add(id);
    }
  }

  // Guardamos el índice en localStorage
  subirMapALocalStorage(INDICEDEBUSQUEDAS, indice); 
  console.log(indice);
  return indice;
};
