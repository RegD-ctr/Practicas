let difNivel = prompt("Ingresa la dificultad (facil, medio, dificil)")

function dificultad(nivel){
    if(nivel === "facil"){
        return 50
    }else if (nivel === "medio"){
        return 100
    }else if(nivel === "dificil"){
        return 500
    }else{
        console.log("No se ingreso una dificultad")
        return 100
    }
}

let numSecreto = Math.floor(Math.random() * dificultad(difNivel)) + 1
let intentos = 10
let adivinansa

let inputNumero = document.getElementById("inputNumero")
let display = document.getElementById("display")
let btnAdivinar = document.getElementById("btnAdivinar")
let mensaje = document.getElementById("mensaje")
let intentosP = document.getElementById("intentos")
let btnReiniciar = document.getElementById("btnReiniciar")
let listaIntentos = document.getElementById("listaIntentos")

btnAdivinar.addEventListener("click", function(){
    adivinansa = parseInt(inputNumero.value)
    if(isNaN(adivinansa)){
        alert("Ingrese un número valido")
    }else{
        if(adivinansa === numSecreto){
            mensaje.textContent = "¡Felicidades, acertaste!"
            inputNumero.disabled = true;
            btnAdivinar.disabled = true;
        }else{
            let nuevoLI = document.createElement("li")
            let textoSpan = document.createElement("span")
            if(adivinansa < numSecreto){
                mensaje.textContent = "El numero secreto es mayor a " + adivinansa
            }else{
                mensaje.textContent = "El numero secreto es menor a " + adivinansa
            }
            intentos--
            intentosP.textContent = "Fallaste, no es el número correcto"
            display.textContent = "Intentos: " + intentos
            textoSpan.textContent = "Número fallido: " + adivinansa
            nuevoLI.appendChild(textoSpan)
            listaIntentos.appendChild(nuevoLI)
            if(intentos === 0){
                mensaje.textContent = "¡Perdiste! El número era: " + numSecreto;
                inputNumero.disabled = true;
                btnAdivinar.disabled = true;
            }
        }
    }
})

btnReiniciar.addEventListener("click", function(){
    location.reload()
})