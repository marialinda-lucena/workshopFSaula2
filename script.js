alert("Ola mundo!");

const numeroAleatorio = parseInt(Math.random() * 10) + 1;

let chute = prompt("Mini game numero secreto!")
let tentativas = 1;

console.log(numeroAleatorio);

while (chute != numeroAleatorio) {
    if (chute > numeroAleatorio) {
        chute = Number (
        prompt("O numero que voce digitou é maior que o numero aleatorio, tente novamente"));
    } else {
        chute = Number (
        prompt("O numero que voce digitou é menor que o numero secreto, tente novamente"));
    }

    tentativas++;
}
alert (`Parabéns, voce acertou em ${tentativas} tenatativas!`);