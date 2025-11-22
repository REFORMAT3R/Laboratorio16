//EJERCICIO 01
const parrafo1 = document.getElementById("miParrafo1");
const boton1 = document.getElementById("btnCambiar1");

boton1.addEventListener("click", () =>{
    parrafo1.textContent = "Texto cambiado";
});

//EJERCICIO 02
const parrafo2 = document.getElementById("miParrafo2");
const boton2 = document.getElementById("btnCambiar2");

boton2.addEventListener("click", () =>{
    if(parrafo2.textContent === "Texto original") {
        parrafo2.textContent = "Texto cambiado";
    } else {
        parrafo2.textContent = "Texto original";
    }
});

//EJERCICIO 03
const body = document.getElementById("cuerpo");
const boton3 = document.getElementById("btnOscuro");

boton3.addEventListener("click", () => {
    body.classList.toggle("oscuro");
});

//EJERCICIO 04
const span = document.getElementById("iterar");
const boton4 = document.getElementById("btnMas");
const boton5 = document.getElementById("btnMenos");
const mensaje = document.getElementById("mensaje");
let contador = 0;

boton4.addEventListener("click", ()=> {
    contador++;
    span.textContent = contador;
    mensaje.textContent = "";
});

boton5.addEventListener("click", ()=> {
    if(contador > 0) {
        contador--;
        span.textContent = contador;
    } else {
        mensaje.textContent = "El contador no puede bajar de 0";
    }
});

//EJERCICIO 05
const input = document.getElementById("textoIngresado");
const btnAgregar = document.getElementById("btnAgregar");
const btnEliminar = document.getElementById("btnEliminar");
const lista = document.getElementById("miLista");
const mensajeLista = document.getElementById("mensajeLista");

btnAgregar.addEventListener("click", () => {
    const texto = input.value.trim();
    if(texto === "") {
        mensajeLista.textContent = "No puedes agregar un elemento vacío";
        return;
    }
    const li = document.createElement("li");
    li.textContent = texto;
    lista.appendChild(li);
    input.value = "";
    mensajeLista.textContent = "";
});
btnEliminar.addEventListener("click", () => {
    if (lista.lastElementChild) {
        lista.removeChild(lista.lastChild);
        mensajeLista.textContent = "";
    } else {
        mensajeLista.textContent = "No hay elementos para eliminar.";
    }
});

//EJERCICIO 06
const form = document.getElementById("miFormulario");
const inputNombre = document.getElementById("nombre");
const inputCorreo = document.getElementById("correo");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    limpiarErrores();
    let valido = true;
    if(inputNombre.value.trim() === "") {
        mostrarError(inputNombre, "El nombre no puede estar vacío");
        valido = false;
    }
    if(inputCorreo.value.trim() === "") {
        mostrarError(inputCorreo, "El correo no puede estar vacío");
        valido = false;
    }
    if(valido) {
        alert("Formulario enviado correctamente");
    }
});

function mostrarError(input, mensaje) {
    const span =document.createElement("span");
    span.textContent = mensaje;
    span.style.color = "red";
    input.insertAdjacentElement("afterend", span);
}

    function limpiarErrores() {
    const spans = document.querySelectorAll("form span");
    spans.forEach(span => span.remove());
}

//EJERCICIO 07
const imagenes = document.querySelectorAll(".imagen");
const imagenGrande = document.getElementById("imgGrande");

imagenes.forEach(mini => {
    mini.addEventListener("click", () => {
        imagenGrande.src = mini.src;
    });
});

//EJERCICIO 08
const productos = [
    { nombre: "Laptop", precio: 3500 },
    { nombre: "Mouse", precio: 80 }
];
const btnTabla = document.getElementById("btnTabla");
const contenedor = document.getElementById("contenedorTabla");
btnTabla.addEventListener("click", () => {
    contenedor.innerHTML = "";
    const tabla = document.createElement("table");
    tabla.border = "1";
    const thead = document.createElement("thead");
    const filaHead = document.createElement("tr");
     const th1 = document.createElement("th");
    th1.textContent = "Nombre";

    const th2 = document.createElement("th");
    th2.textContent = "Precio";

    filaHead.appendChild(th1);
    filaHead.appendChild(th2);
    thead.appendChild(filaHead);
    tabla.appendChild(thead);

    const tbody = document.createElement("tbody");

    productos.forEach(item => {
        const fila = document.createElement("tr");

        const tdNombre = document.createElement("td");
        tdNombre.textContent = item.nombre;

        const tdPrecio = document.createElement("td");
        tdPrecio.textContent = item.precio;

        fila.appendChild(tdNombre);
        fila.appendChild(tdPrecio);
        tbody.appendChild(fila);
    });
    tabla.appendChild(tbody);
    contenedor.appendChild(tabla);
});

//EJERCICIO 09
const listaFrutas = document.getElementById("listaFrutas");
listaFrutas.addEventListener("click", (e) => {
    if(e.target.tagName === "LI") {
        e.target.remove();
    }
});

//EJERCICIO 10
const cuadrado = document.getElementById("cuadrado");
const btnMover = document.getElementById("btnMover");
const btnReiniciar = document.getElementById("btnReiniciar");
btnMover.addEventListener("click", () => {
    cuadrado.classList.add("mover");
});
btnReiniciar.addEventListener("click", () => {
    cuadrado.classList.remove("mover");
});

//EJERCICIO 11 
const nuevoForm = document.getElementById("formUsuario");
const tbody = document.getElementById("tbodyUsuarios");
const nuevoNombre = document.getElementById("nuevoNombre");
const inputEdad = document.getElementById("edad");

// Aquí guardamos la fila REAL cuando editamos
let filaActual = null;

// --------------------- FORMULARIO ---------------------
nuevoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = nuevoNombre.value.trim();
    const edad = inputEdad.value.trim();

    if (nombre === "" || edad === "") {
        alert("Completa todos los campos");
        return;
    }
    if (filaActual === null) {
        agregarUsuario(nombre, edad);
    } else {
        actualizarUsuario(nombre, edad);
    }
    nuevoForm.reset();
    filaActual = null; // Dejamos de editar
});

// --------------------- CREAR ---------------------
function agregarUsuario(nombre, edad) {
    const fila = document.createElement("tr");

    const tdNombre = document.createElement("td");
    tdNombre.textContent = nombre;

    const tdEdad = document.createElement("td");
    tdEdad.textContent = edad;

    const tdAcciones = document.createElement("td");

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.classList.add("editar");

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.classList.add("eliminar");

    tdAcciones.appendChild(btnEditar);
    tdAcciones.appendChild(btnEliminar);

    fila.appendChild(tdNombre);
    fila.appendChild(tdEdad);
    fila.appendChild(tdAcciones);

    tbody.appendChild(fila);
}

// --------------------- PREPARAR EDICIÓN ---------------------
function prepararEdicion(fila) {
    filaActual = fila; // Guardamos la fila real directamente

    nuevoNombre.value = fila.children[0].textContent;
    inputEdad.value = fila.children[1].textContent;
}

// --------------------- ACTUALIZAR ---------------------
function actualizarUsuario(nombre, edad) {
    filaActual.children[0].textContent = nombre;
    filaActual.children[1].textContent = edad;
}

// --------------------- DELEGACIÓN DE EVENTOS ---------------------
tbody.addEventListener("click", (e) => {
    const elemento = e.target;
    // EDITAR
    if (elemento.classList.contains("editar")) {
        const fila = elemento.parentElement.parentElement; 
        prepararEdicion(fila);
    }
    // ELIMINAR
    if (elemento.classList.contains("eliminar")) {
        const fila = elemento.parentElement.parentElement;
        fila.remove();
    }
});

//EJERCICIO 12
let persona = {
    nombre: "Carlos",
    edad: 25,
    ciudad: "Madrid"
};
let personaJSON =JSON.stringify(persona);
console.log(personaJSON);

//EJERCICIO 13
let cadenaJSON = '{"nombre":"Lucía","edad":30,"ciudad":"Barcelona"}';
let cadena = JSON.parse(cadenaJSON);
let parrafo3 = document.getElementById("resultado");
parrafo3.textContent = cadena.nombre;

//EJERCICIO 14
let productosNuevos = [
    { nombre: "Laptop", precio: 1200 },
    { nombre: "Mouse", precio: 25 },
    { nombre: "Audífonos", precio: 80 }
];

let productosJSON = JSON.stringify(productosNuevos);
console.log("JSON:", productosJSON);

let productosConvertidos = JSON.parse(productosJSON);

const ul = document.getElementById("listaProductos");

productosConvertidos.forEach(producto => {
    const li = document.createElement("li");
    li.textContent = producto.nombre;
    ul.appendChild(li);
});

//EJERCICIO 15
let usuario = {
    nombre: "Carlos Pérez",
    correo: "carlos@example.com",
    rol: "Administrador"
};
localStorage.setItem("usuarioData", JSON.stringify(usuario));
let usuarioGuardado = JSON.parse(localStorage.getItem("usuarioData"));
const div = document.getElementById("datosUsuario");
const pNombre = document.createElement("p");

pNombre.textContent = "Nombre: " + usuarioGuardado.nombre;
const pCorreo = document.createElement("p");
pCorreo.textContent = "Correo: " + usuarioGuardado.correo;
const pRol = document.createElement("p");
pRol.textContent = "Rol: " + usuarioGuardado.rol;

div.appendChild(pNombre);
div.appendChild(pCorreo);
div.appendChild(pRol);

//EJERCICIO 16
let librosJSON = `[
    { "titulo": "Cien años de soledad", "autor": "Gabriel García Márquez" },
    { "titulo": "1984", "autor": "George Orwell" },
    { "titulo": "El principito", "autor": "Antoine de Saint-Exupéry" }
]`;

let libros = JSON.parse(librosJSON);
const tbody2 = document.getElementById("tbodyLibros");
libros.forEach(libro => {
    const fila = document.createElement("tr");

    const tdTitulo = document.createElement("td");
    tdTitulo.textContent = libro.titulo;

    const tdAutor = document.createElement("td");
    tdAutor.textContent = libro.autor;

    fila.appendChild(tdTitulo);
    fila.appendChild(tdAutor);

    tbody2.appendChild(fila);
});

//EJERCICIO 17
let usuarioJSON = `{
    "nombre": "Carlos",
    "edad": 25,
    "ciudad": "Lima"
}`;
let usuario2 = JSON.parse(usuarioJSON);

console.log("Antes:", usuario2);

usuario2.edad = 30; 

console.log("Después:",  usuario2);
const usuarioActualizadoJSON = JSON.stringify(usuario2);
console.log("JSON actualizado:", usuarioActualizadoJSON);

//EJERCICIO 18
const inputNombre2 = document.getElementById("nombreUsuario");
const btnGuardar = document.getElementById("btnGuardar");
btnGuardar.addEventListener("click", () => {
    const nombre = inputNombre2.value.trim();
    if (nombre === "") {
        console.log("Ingresa un nombre válido");
        return;
    }

    const usuario = {
        nombre: nombre
    };

    let usuarioJSON = JSON.stringify(usuario);
    console.log("Objeto JSON:", usuarioJSON);
});

//EJERCICIO 19
let tareasJSON = `[
    { "titulo": "Estudiar JavaScript",   "completada": true },
    { "titulo": "Practicar ejercicios",  "completada": false },
    { "titulo": "Leer documentación",    "completada": true }
]`;
let tareas = JSON.parse(tareasJSON);
const lista2 = document.getElementById("listaTareas");
tareas.forEach(tarea => {
    const li = document.createElement("li");
    li.textContent = tarea.titulo;

    if (tarea.completada) {
        li.style.color = "green";
    } else {
        li.style.color = "red";
    }
    lista2.appendChild(li);
});

//EJERCICIO 20
const form2 = document.getElementById("formPerfil");
const inputNombre3 = document.getElementById("nombreOtro");
const inputEdad2 = document.getElementById("edadOtro");
const inputPais = document.getElementById("paisOtro");
const perfilNombre = document.getElementById("perfilNombre");
const perfilEdad = document.getElementById("perfilEdad");
const perfilPais = document.getElementById("perfilPais");

const perfilGuardado = localStorage.getItem("perfilUsuario");

if (perfilGuardado) {
    const datos = JSON.parse(perfilGuardado);
    mostrarPerfil(datos);
}

form2.addEventListener("submit", function (e) {
    e.preventDefault();

    const datos = {
        nombre: inputNombre3.value.trim(),
        edad: inputEdad2.value.trim(),
        pais: inputPais.value.trim()
    };

    localStorage.setItem("perfilUsuario", JSON.stringify(datos));
    mostrarPerfil(datos);

    form2.reset();
});

function mostrarPerfil(datos) {
    perfilNombre.textContent = "Nombre: " + datos.nombre;
    perfilEdad.textContent = "Edad: " + datos.edad;
    perfilPais.textContent = "País: " + datos.pais;
}