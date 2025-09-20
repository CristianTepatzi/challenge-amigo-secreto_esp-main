// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. 
// Aquí deberás desarrollar la lógica para resolver el problema.

//CHALLENGE AMIGO SECRETO ORACLE ONE Y ALURA LATAM
// Cristian Angulo Tepatzi

// Creamos un array para guardar los nombres
let amigos = [];

// Función para agregar nombres
function agregarAmigo() {
    const input = document.getElementById("amigo"); // campo de texto
    const nombre = input.value.trim(); // quitamos espacios extras

    if (nombre === "") {
        alert("Por favor, ingresa un nombre válido."); 
        return;
    }

    amigos.push(nombre); // lo añadimos a la lista
    input.value = ""; // limpiamos el campo
    mostrarLista(); // actualizamos la lista visible
}

// Función para mostrar la lista en la página
function mostrarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // limpiamos antes de volver a pintar

    amigos.forEach((amigo) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Función para sortear un amigo
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay amigos en la lista para sortear.");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const ganador = amigos[indice];

    document.getElementById("resultado").textContent = "🎉 El amigo sorteado es: " + ganador;
}
