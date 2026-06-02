let numeros = []


for (let i = 0; i < 15; i++) {
    let numero = Number(prompt(`Digite o ${i + 1}º número:`));
    numeros[i] = numero
}

alert(`Vetor completo: ${numeros}`)
alert("Posições com valores multiplos de 10:")

for(let i = 0; i < 15; i++) {
    if (numeros[i] % 10 == 0 ) {
        alert(`Posição ${i}`)
    }
}