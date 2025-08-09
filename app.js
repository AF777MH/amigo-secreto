let amigos = [];
// Usamos corchetes para declarar un array (lista)
let amigo = document.getElementById('amigo');
// Referencia al campo de texto (input) que esta en el HTML
let lista = document.getElementById('listaAmigos');
// Hace referencia al <ul> que investigue porque no sabia, es donde se mostraran los nombres.
let resultado = document.getElementById('resultado');
// el mismo caso de arriba, muestra el ganador


function agregarAmigo() {
// Aqui se captura el valor del input
let nombre = amigo.value;
// Este verifica si el usuario escribio algo (se tienen en cuenta los espacios)
if (nombre) {
// Si hay texto, lo agrega al array (amigos)
    amigos.push(nombre);
// Limpia la lista, elimina todos los <li> existentes,vuelve a crear la lista de nombres guardados en el array amigos.
    actualizarLista();
// Limpia el campo de texto para nuevo ingreso
    amigo.value = "";
  } else {
// Si el campo está vacío, muestra alerta
    alert("¡Debes escribir un nombre!");
  }
}


function actualizarLista() {
  lista.innerHTML = ""; // Limpiar la lista <ul>
  let contador = 0;
  while (contador < amigos.length) {
    lista.innerHTML += "<li>" + amigos[contador] + "</li>"; // Use <li> para cada nombre, el <li> se usa de manera profesional segun mi investigacion.
    contador = contador + 1;
  }
}

function sortearAmigo() {
  if (amigos.length === 0) {
// Si no tenemos nombres en el array (lista)
    resultado.innerHTML = "¡No hay amigos en la lista!";
// Termina la funcion sortearAmigo
    return;
  }
  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
// Genera un indice (nombre) aleatorio
  resultado.innerHTML = "El amigo secreto es:" + amigos[indiceAleatorio];
// Muestra el nombre que fue seleccionado
}



