
let randomNumber;
let tentativas = 10;


//inicia a pagina com o numero de tentativas
window.onload = function () {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    console.log(randomNumber);
    document.getElementById("TentativasRestantes").textContent = `Numero de Tentativas: ${tentativas} ❤️`;

}


//converte e puxa o resposta do usuario pelo id 
const obterValores = (id) => document.getElementById(id);
const obterResposta = () => parseFloat(obterValores("palpite").value);

function valor() {

    
    console.log("o botao foi ativado");

    const valorUsuario = obterResposta();
    const numeroSorteado = randomNumber;




    //verifica se o usuario ainda tem tentativas restantes
    if (tentativas <= 1) {
        document.getElementById("TentativasRestantes").textContent = `Numero de Tentativas: ${tentativas} 💔`;
        document.getElementById("final").textContent = `Você perdeu! O número secreto era ${randomNumber}`;
        document.getElementById("chute").disabled = true;
        return;
        

    }

    //verificando se e um numero valido

    if (valorUsuario === null || valorUsuario <= 0) {
        console.log("resposta invalida digite um numero entre 1 e 100");
        return;
    }

    //compara o valor dado pelo usuario venceu se caso nao tenha vencido retira uma tentativa e limpa a interface
    if (valorUsuario === numeroSorteado) {
        
        document.getElementById("final").textContent = "Você acertou!";
        document.getElementById("chute").disabled = true;
        document.getElementById("dicas").textContent="";
        return;
    }
    else if (valorUsuario <= numeroSorteado) {
        
        document.getElementById("dicas").textContent="O número secreto é maior";
        tentativas--;

    }
    else if(valorUsuario >= numeroSorteado)
    {
        document.getElementById("dicas").textContent=`O número secreto é menor`;
        tentativas--;
    }
    
    //atualiza a interface
    document.getElementById("lastNumber").textContent=`O ultimo numero digitado foi ${valorUsuario}`;
    document.getElementById("TentativasRestantes").textContent = `Numero de Tentativas: ${tentativas} ❤️`;
    document.getElementById("palpite").value="";



}
