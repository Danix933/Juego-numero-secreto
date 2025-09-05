let listaNumerosSorteados = [];
let numeroMaximo = 10;
let numeroSecreto = generarNumeroSecreto();
let intentos = 1;


function asignarTextoElemento(elemento, texto) {
    let elementoHtml = document.querySelector(elemento);
    elementoHtml.innerHTML = texto;
    return;
}

function verificarIntento() {
let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

if(numeroDeUsuario === numeroSecreto){
    asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1)?'vez':'veces'}`);
    document.getElementById('reiniciar').removeAttribute('disabled');
} else {
    // el usuario no acertó
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor')
        }
        intentos++;
        limpiarCaja();
    }
    return;
} 


function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
   // Si el número generado está incluido en la lista 
   if (listaNumerosSorteados.length == numeroMaximo){
asignarTextoElemento('p','Ya se sortearon todos los número posibles');
return null; //Importante: devolver algo esplícito
   } else {
   if (listaNumerosSorteados.includes(numeroGenerado)) {
    return generarNumeroSecreto();
} else {
    listaNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;
};
}
}
function limpiarCaja() {
document.querySelector('#valorUsuario').value = '';
}

function condicionesIniciales(){
asignarTextoElemento('h1', 'Juego del número secreto');
asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;
}

function reiniciarJuego() {
    //Limpiar la caja
    limpiarCaja(); 
    //Indicar mensaje de intervalos
   condicionesIniciales();
    //Generar número aleatorio
    //deshabilitar el boton de nuevo juego
    //inicializar el número de intentos
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}
 condicionesIniciales();


