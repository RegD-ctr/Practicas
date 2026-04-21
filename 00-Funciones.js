const formulario = document.getElementById("formulario");
const inputUsuario = document.getElementById("usuario");
const inputContraseña = document.getElementById("contraseña");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(event) {
    event.preventDefault(); // Evita que el formulario se envíe
    const usuario = inputUsuario.value;
    const contraseña = inputContraseña.value;

    if(usuario === "admin" && contraseña === "1234") {
        mensaje.textContent = "¡Inicio de sesión exitoso!";
        mensaje.style.color = "green";
    } else {
        mensaje.textContent = "Usuario o contraseña incorrectos.";
        mensaje.style.color = "red";
    } 
});