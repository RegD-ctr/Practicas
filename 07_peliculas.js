let pelicula
let tipo 
let pagina
let listaAnterior = ""
let html = ""

let inputPelicula = document.getElementById("inputPelicula")
let inputTipo = document.getElementById("inputTipo")
let inputPagina = document.getElementById("inputPagina")
let btnBuscar = document.getElementById("btnBuscar")
let resultado = document.getElementById("resultado")

inputPelicula.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        btnBuscar.click();
    }
})
inputTipo.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        btnBuscar.click();
    }
})
inputPagina.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        btnBuscar.click();
    }
})

btnBuscar.addEventListener("click", async function(){
    pelicula = inputPelicula.value.trim()
    tipo = inputTipo.value.trim()
    pagina = inputPagina.value.trim()
    
    let API = `https://www.omdbapi.com/?s=${pelicula}&type=${tipo}&page=${pagina}&apikey=7c52ed51`

    if(pelicula === ""){
        resultado.textContent = "Ingresa una pelicula"
        return
    }

    try{
        let respuesta = await fetch(API)
        let datos = await respuesta.json()
        
        if (datos.Response === "True") {
            let peliculasEncontradas = datos.Search
            resultado.innerHTML = "" 
            html = ""
            
            peliculasEncontradas.forEach(item => {
                let nombre = item.Title
                let year = item.Year
                let imagen = item.Poster
                let tipoContenido = item.Type

                html += `
                    <div class="tarjeta-pelicula" data-id="${item.imdbID}" style="cursor: pointer;">
                        <h2>${nombre}</h2>
                        <img src="${imagen !== "N/A" ? imagen : 'ruta-a-imagen-por-defecto.jpg'}"> 
                        <p><strong>Año:</strong> ${year}</p>
                        <p><strong>Tipo:</strong> ${tipoContenido}</p>
                    </div>
                    <hr>
                `
                
            })
            resultado.innerHTML = html
        } else {
            resultado.innerHTML = `<p>Película no encontrada: ${datos.Error}</p>`
        }
    }
    catch(error){
        resultado.innerHTML = `<p>Error de conexión: ${error}</p>`
    }
})

resultado.addEventListener("click", async function(event) {
    let tarjeta = event.target.closest(".tarjeta-pelicula");

    if (tarjeta) {
        let idPelicula = tarjeta.getAttribute("data-id");
        let API_DETALLE = `https://www.omdbapi.com/?i=${idPelicula}&plot=full&apikey=7c52ed51`

        try {
            let respuesta = await fetch(API_DETALLE);
            let detalle = await respuesta.json();

            if (detalle.Response === "True") {
                listaAnterior = resultado.innerHTML

                resultado.innerHTML = `
                    <button id="btnVolver" style="margin-bottom: 20px; padding: 5px 15px; cursor: pointer;">⬅ Volver a la lista</button>
                    
                    <div class="detalle-pelicula">
                        <h2>${detalle.Title}</h2>
                        <p><strong>Director:</strong> ${detalle.Director}</p>
                        <p><strong>Género:</strong> ${detalle.Genre}</p>
                        <p><strong>Calificación IMDb:</strong> ⭐ ${detalle.imdbRating}</p>
                        <hr>
                        <p style="text-align: justify; line-height: 1.5;">${detalle.Plot}</p>
                    </div>
                `

                let btnVolver = document.getElementById("btnVolver")
                btnVolver.addEventListener("click", function() {
                    resultado.innerHTML = listaAnterior
                })
            }
        } catch (error) {
            console.error("Error al cargar los detalles:", error)
        }
    }
})