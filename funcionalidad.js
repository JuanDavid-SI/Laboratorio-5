// Lista de imágenes disponibles
const imagenes = [
    "img/resultado1.jpg", // BAR
    "img/resultado2.jpg", // CAMPANA
    "img/resultado3.jpg", // LIMÓN
    "img/resultado4.jpg", // CEREZAS
    "img/resultado5.jpg"  // SIETE
];

let contadorResultados = 1;

// Contadores de estadísticas
let ganadas = 0;
let casi = 0;
let perdidas = 0;

function actualizarHistorial(mensaje) {
    const historialDiv = document.querySelector('#historial');
    const nuevaEntrada = document.createElement('p');
    nuevaEntrada.textContent = `${contadorResultados}º - ${mensaje}`;
    historialDiv.prepend(nuevaEntrada);
    contadorResultados++;
}

function actualizarEstadisticas() {
    document.getElementById("ganadas").textContent = ganadas;
    document.getElementById("casi").textContent = casi;
    document.getElementById("perdidas").textContent = perdidas;
}

function girar() {

    // Elegir 3 imágenes aleatorias
    let r1 = Math.floor(Math.random() * imagenes.length);
    let r2 = Math.floor(Math.random() * imagenes.length);
    let r3 = Math.floor(Math.random() * imagenes.length);

    // Actualizar imágenes
    document.querySelector('#carrete1 img').src = imagenes[r1];
    document.querySelector('#carrete2 img').src = imagenes[r2];
    document.querySelector('#carrete3 img').src = imagenes[r3];


    // Evaluación del resultado
    let mensajeFinal = "";
    
    if (r1 === r2 && r2 === r3) {
        mensajeFinal = "GANASTE 🎉";
        ganadas++;

    } else if (r1 === r2 || r1 === r3 || r2 === r3) {
        mensajeFinal = "CASI 😮";
        casi++;

    } else {
        mensajeFinal = "PERDISTE 😢";
        perdidas++;
    }

    // Mostrar resultado
    const resultadoParrafo = document.querySelector('#resultado p');
    resultadoParrafo.textContent = mensajeFinal;

    resultadoParrafo.className =
        mensajeFinal.includes("GANASTE") ? "ganaste" :
        mensajeFinal.includes("CASI") ? "casi" :
        "perdiste";

    // Agregar al historial
    actualizarHistorial(mensajeFinal);

    // Actualizar estadísticas
    actualizarEstadisticas();
}
