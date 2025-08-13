let numeroSecreto;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

let intentos;

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);

    // Validar si el usuario ingresó un número válido
    if (isNaN(numeroUsuario)) {
        asignarTextoElemento('p', 'Por favor, ingresa un número válido.');
        return;
    }

    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento(
            'p',
            `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`
        );
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++; // Solo aumenta si falló
        limpiarCaja();
    }
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    // Si ya sorteamos todos los números posibles
    if (listaNumerosSorteados.length === numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
        return null; // Devuelve null para indicar que no hay más números
    }

    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    console.log("Número generado:", numeroGenerado);
    console.log("Lista actual:", listaNumerosSorteados);

    // Si el número ya fue sorteado, volver a generar
    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Ingresa un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    if (numeroSecreto !== null) {
        intentos = 1;
    }
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

// Inicializar textos
condicionesIniciales();
