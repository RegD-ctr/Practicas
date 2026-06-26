let btnAgregar = document.getElementById("btnAgregar");
let inputTarea = document.getElementById("inputTarea");
let ListaTareas = document.getElementById("ListaTareas");

let arregloTareas = JSON.parse(localStorage.getItem("misTareas")) || [];

function mostrarTareas() {
    ListaTareas.innerHTML = ""; 

    arregloTareas.forEach(function(tarea, index) {
        let nuevoLI = document.createElement("li");
        
        let textoSpan = document.createElement("span");
        textoSpan.textContent = tarea + " ";
        
        let btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.addEventListener("click", function() {
            let nuevoTexto = prompt("Edita tu tarea:", tarea);
            if (nuevoTexto !== null && nuevoTexto.trim().length > 0) {
                arregloTareas[index] = nuevoTexto.trim(); 
                guardarTareas(); 
                mostrarTareas(); 
            }
        });

        let btnCompletar = document.createElement("button");
        btnCompletar.textContent = "✓";
        btnCompletar.addEventListener("click", function() {
            nuevoLI.style.textDecoration = "line-through";
            nuevoLI.style.opacity = "0.5";
        });

        let btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.addEventListener("click", function() {
            arregloTareas.splice(index, 1); 
            guardarTareas();
            mostrarTareas();
        });

        nuevoLI.appendChild(textoSpan);
        nuevoLI.appendChild(btnCompletar);
        nuevoLI.appendChild(btnEditar);
        nuevoLI.appendChild(btnEliminar);
        
        ListaTareas.appendChild(nuevoLI);
    });
}

function guardarTareas() {
    localStorage.setItem("misTareas", JSON.stringify(arregloTareas));
}

btnAgregar.addEventListener("click", function() {
    let textoTarea = inputTarea.value;
    
    if (textoTarea.trim().length === 0) {
        alert("Campo vacío, no se puede agregar.");
    } else {
        arregloTareas.push(textoTarea.trim()); 
        guardarTareas(); 
        mostrarTareas(); 
        inputTarea.value = ""; 
    }
});

inputTarea.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        btnAgregar.click();
    }
});

mostrarTareas();