function calculaFactorial() {
    let input = document.getElementById("numero");
    let valor = input.value;
    let numero = Number(valor);

    // Validar entrada
    if (valor === "") {
        alert("Por favor, introduzca un número.");
        return;
    }
    if (!Number.isInteger(numero) || numero < 0) {
        alert("Introduzca un número entero positivo.");
        return;
    }

    // Calcular factorial
    let total = 1;
    for (let i = 1; i <= numero; i++) {
        total *= i;
    }

    // Mostrar resultado
    document.getElementById("resultado").textContent =
        "El factorial de " + numero + " es: " + total;
    document.getElementById("error").textContent = "";

    // Limpiar input
    input.value = "";
    input.focus();
}

document.getElementById("calcularBtn").onclick = calculaFactorial;

