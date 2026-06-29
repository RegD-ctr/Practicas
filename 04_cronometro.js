let segundos = 0
let intervalo = null

let display = document.getElementById("display")
let btnStart = document.getElementById("btnStart")
let btnVuelta = document.getElementById("btnVuelta")
let btnReset = document.getElementById("btnReset")

let ListaTiempo = document.getElementById("ListaTiempo")

function formatearTiempo(segundos) {
    let minutos = Math.floor(segundos / 60000)
    let segundo = Math.floor((segundos % 60000) / 1000)
    let centesimas = Math.floor((segundos % 1000) / 10)

    let minutosTexto = minutos.toString().padStart(2, "0")
    let segundosTexto = segundo.toString().padStart(2, "0")
    let miliSegundosTexto = centesimas.toString().padStart(2, "0")

    return minutosTexto + ":" + segundosTexto + ":" + miliSegundosTexto
}

btnStart.addEventListener("click", function(){
    if (intervalo === null) {
        intervalo = setInterval(function() {
            segundos+= 10;
            display.textContent = formatearTiempo(segundos)
        }, 10)
        
        btnStart.textContent = "Stop"
        
    } else {
        clearInterval(intervalo)
        intervalo = null
        btnStart.textContent = "Start"
    }
})

btnVuelta.addEventListener("click", function(){
    if (segundos === 0) return;
    let nuevoLI = document.createElement("li")
    let textoSpan = document.createElement("span")
    textoSpan.textContent = formatearTiempo(segundos)
    nuevoLI.appendChild(textoSpan)
    ListaTiempo.appendChild(nuevoLI)
})

btnReset.addEventListener("click", function(){
    clearInterval(intervalo)
    intervalo = null 
    segundos = 0
    display.textContent = formatearTiempo(0)
    ListaTiempo.innerHTML = ""
    btnStart.textContent = "Start"
})