function verProductos(){
  document.getElementById("productos").scrollIntoView({
    behavior:"smooth"
  });
}

const botones = document.querySelectorAll(".comprar");
const mensaje = document.getElementById("mensaje");

botones.forEach(boton => {

  boton.addEventListener("click", () => {

    mensaje.style.display = "block";

    setTimeout(() => {
      mensaje.style.display = "none";
    }, 2000);

  });

});