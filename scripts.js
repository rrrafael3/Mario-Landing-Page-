const form = document.querySelector(".Formulario-Fale-Conosco")
const mascara = document.querySelector(".mascara-formulario")


function cliqueinobotao() {
form.style.left = "50%"
form.style.transform = "translateX(-50%)"
mascara.style.visibility = "visible"
}

function clicoumascara() {
    mascara.style.visibility = "hidden"
   form.style.left = "-230px"
form.style.transform = "translateX(0)"
}