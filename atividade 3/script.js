let numeros = [];
let vetor = "[";

for (let i = 0; i < 15; i++) {
    let numero = Number(prompt(`Digite o ${i + 1}º número:`));
    numeros[i] = numero;
}

for (let i = 0; i < 15; i++) {
    vetor += numeros[i];

    if (i < 14) {
        vetor += ", ";
    }
}

vetor += "]";

alert(`Vetor completo: ${vetor}`);

alert("Posições com valores múltiplos de 10:");

for (let i = 0; i < 15; i++) {
    if (numeros[i] % 10 == 0) {
        alert(`Posição ${i}`);
    }
}