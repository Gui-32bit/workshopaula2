alert("Ola mundo");

const numeroAleatorio = parseInt(Math.random() * 10)+2;
let chute = prompt("Mini game número secreto!!!")
let tentativas = 1;
console.log(numeroAleatorio);

while (chute != numeroAleatorio) {
    if (chute === numeroAleatorio) {
        break;
    }
    if(chute > numeroAleatorio) {
        tentativas++;
        chute = prompt(
        alert("O número que você digitou é maior que o número aleatorio,tente novamente!")
        );
    }
    if (chute < numeroAleatorio) {
        tentativas++;
        chute = prompt(
        alert("O número que você digitou é menor que o número aleatorio,tente novamente!")
        )
    } else {
        alert(`Parabéns você advinhou o número secreto que foi: ${numeroAleatorio} com ${tentativas} tentativas`)
    }
}