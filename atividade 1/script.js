let idades = [];
let soma = 0;

for (let i = 0; i < 8; i++) {
    let idade = Number(prompt(`Digite a idade da ${i + 1}ª pessoa:`));
    idades[i] = idade
    soma += idades[i];
}

let media = soma / 8;

alert(`Média das idades:, ${media}`);