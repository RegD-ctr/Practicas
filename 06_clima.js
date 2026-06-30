const API_KEY ="ce957a85a0f9a144896c37fb33e71267"

let inputCiudad = document.getElementById("inputCiudad")
let btnBuscar = document.getElementById("btnBuscar")
let resultado = document.getElementById("resultado")
let ciudad 

inputCiudad.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        btnBuscar.click();
    }
})

btnBuscar.addEventListener("click", async function(){
    ciudad = inputCiudad.value.trim()
    console.log(ciudad)

    if (ciudad === "") {
        resultado.textContent = "Ingresa una ciudad";
        return;
    }

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`

    try{
        let respuesta = await fetch(url)
        let datos = await respuesta.json()

        if(datos.cod === "404"){
            resultado.innerHTML = `<p style="color: red;">Ciudad no encontrada. Revisa la ortografía.</p>`
            return
        }

        let nombre = datos.name
        let temperatura = datos.main.temp
        let humedad = datos.main.humidity
        let descripcion = datos.weather[0].description

        let icono = datos.weather[0].icon
        let urlIcono = `https://openweathermap.org/img/wn/${icono}@2x.png`

        resultado.innerHTML = `
            <h2>${nombre}</h2>
            <img src="${urlIcono}" alt="${descripcion}">
            <p><strong>Temperatura:</strong> ${temperatura}°C</p>
            <p><strong>Condición:</strong> ${descripcion}</p>
            <p><strong>Humedad:</strong> ${humedad}%</p>
        `
    }catch(error){
        console.log("Error en: " + error)
    }
})