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
let contador = 0;

boton4.addEventListener("click", ()=> {
    contador++;
    span.textContent = contador;
});

boton5.addEventListener("click", ()=> {
    contador--;
    span.textContent = contador;
});