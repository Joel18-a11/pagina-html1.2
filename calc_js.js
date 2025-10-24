var valor1 = null;
var valor2 = null;

var modal = document.getElementById("resultModal");
var resultText = document.getElementById("resultText");
var span = document.getElementsByClassName("close")[0];

span.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function obtenerValores() {
    valor1 = document.getElementsByName("num1")[0].value;
    valor2 = document.getElementsByName("num2")[0].value;
}

function mostrarResultado(mensaje) {
    resultText.textContent = mensaje;
    modal.style.display = "block";
}

function suma(){
    obtenerValores();
    var sum = parseInt(valor1) + parseInt(valor2);
    mostrarResultado("El resultado de la suma es: " + sum);
}

function resta(){
    obtenerValores();
    var res = parseInt(valor1) - parseInt(valor2);
    mostrarResultado("El resultado de la resta es: " + res);
}

function multi(){
    obtenerValores();
    var prod = parseInt(valor1) * parseInt(valor2);
    mostrarResultado("El resultado de la multiplicación es: " + prod);
}

function division(){
    obtenerValores();
    if(parseInt(valor2) === 0) {
        mostrarResultado("Error: No se puede dividir entre cero");
        return;
    }
    var div = parseInt(valor1) / parseInt(valor2);
    mostrarResultado("El resultado de la división es: " + div);
}

function limpiar(){
    document.getElementsByName("num1")[0].value = "";
    document.getElementsByName("num2")[0].value = "";
    mostrarResultado("Campos limpiados");
}