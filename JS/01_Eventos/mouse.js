const caja = document.getElementById ("caja");
caja.addEventListener ("mouseover", function(){
    caja.style.backgroundColor = "orange";
});

caja.addEventListener("mouseout", function(){
    caja.style.backgroundColor = " gray";
});

let btn = document.getElementById ("miboton");
let mensaje = document.createElement("p");
document.body.appendChild(mensaje);
btn.addEventListener("click", function(){
    mensaje.textContent ="Acción ejecutada una sola vez";
}, { once: true});