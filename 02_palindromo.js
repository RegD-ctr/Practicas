
function palindromo() {
    let final = 1
    let cadena = ""
    while(final == 1){
        cadena = prompt("Dame la cadena que deseas analizar")
        let cadInvertida = cadena.split("").reverse().join('')
        if (cadena.toLocaleLowerCase() == cadInvertida.toLocaleLowerCase()){
            alert("La cadena: "+ cadena + ", ¡es un palindromo!")
        }else{
            alert("La cadena: "+ cadena + ", no es un palindromo")
        }
        final = Number(prompt("¿Analizar otra palabra? (1 = sí | 0 = no)"));    
    }
}
palindromo()