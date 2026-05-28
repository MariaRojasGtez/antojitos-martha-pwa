document.addEventListener("DOMContentLoaded", function(){

    const bienvenida = document.getElementById("bienvenida");

    if(localStorage.getItem("bienvenidaMostrada")){

        bienvenida.style.display = "none";

    }

});

function cerrarBienvenida(){

    const bienvenida = document.getElementById("bienvenida");

    bienvenida.style.display = "none";

    localStorage.setItem("bienvenidaMostrada", "true");

}