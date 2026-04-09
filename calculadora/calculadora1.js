function AdicionarNumero(numero){
    const tela = document.getElementById('resultado')//quando vc clica nos numeros aparece na tela 
    tela.innerText = tela.innerText + numero // aparece os numeros juntos tipo se apertar o numero 1 2 3 vai aparecer tds "123"

}

let numeroAnterior = ""// n usar array ele é mais para uma lista de coisas, ja a variavel é para guardar um valor unico
let operacao = ""

function Mais(){
    const tela = document.getElementById("resultado") 
    // pega o visor (onde os números aparecem)
    const expressao = document.getElementById("expressao")

    if (numeroAnterior != ""){
    Calcular()
    }

    numeroAnterior = tela.innerText 
    // guarda o número que o usuário digitou antes de clicar no +
    operacao = "+" 
    // guarda qual operação foi escolhida (no caso, soma)

    expressao.innerText = numeroAnterior + " + "
    //mostra a conta na tela 

    tela.innerText = "" 
    // limpa o visor pra pessoa digitar o próximo número
}

function Subtracao(){
     const tela = document.getElementById("resultado") 
    const expressao = document.getElementById("expressao")
    //pega a tela

    if (numeroAnterior != ""){
    Calcular()
    }

    numeroAnterior = tela.innerText
    //pega o numero q digitou antes do - q oq digitou dps 
    operacao = "-"
    //guarda a operação q foi escolhida, aq é -

    expressao.innerText = numeroAnterior + " - " 

    tela.innerText = ""
}

function Multiplicacao(){
    
    const tela = document.getElementById("resultado")
    const expressao = document.getElementById("expressao")
    //pega a tela

    if (numeroAnterior != ""){
    Calcular()
}

    numeroAnterior = tela.innerText
    //pega o numero q digitou dps da *
    operacao = "*"
   //guarda a operação escolhida 
   expressao.innerText = numeroAnterior + " × "

   tela.innerText = ""
}

function Divisao(){
    const tela = document.getElementById("resultado")
    const expressao = document.getElementById("expressao")

    if (numeroAnterior != ""){
    Calcular()
}

    numeroAnterior = tela.innerText
    operacao = "/"
     expressao.innerText = numeroAnterior + "  ÷ " 

    tela.innerText = ""

}
function Porcentagem(){
    operacao = "%"
    const tela = document.getElementById("resultado")
    const expressao = document.getElementById("expressao")
    numeroAnterior = document.getElementById("resultado").innerText
    document.getElementById("resultado").innerText = ""

}
function Potencia(){
    operacao = "^"//^ é para fazer o calculo base ^ expoente
    const tela = document.getElementById("resultado")
    const expressao = document.getElementById("expressao")
    numeroAnterior = document.getElementById("resultado").innerText
    document.getElementById("resultado").innerText = ""


}
function Raiz(){
    const tela = document.getElementById("resultado")
    const expressao = document.getElementById("expressao")

    let numero = Number(tela.innerText)
    //transforma em numero

    if(numero < 0 ){
        tela.innerText = "Erro"
        return
    }//N existe na matematica raiz de numero negativo(no basico)

    let resultado = Math.sqrt(numero)
    //faz a raiz quadrada

    tela.innerText = resultado
    //aparece o  resultado na tela 

}

function Calcular(){
    const tela = document.getElementById("resultado")
    const expressao = document.getElementById("expressao")

    let numeroAtual = tela.innerText
    let resultado = 0

    if (operacao == "+"){
        resultado = Number(numeroAnterior) + Number(numeroAtual)
    } 
    else if(operacao == "-"){
        resultado = Number(numeroAnterior) - Number(numeroAtual)
    }
    else if(operacao == "*"){
        resultado = Number(numeroAnterior) * Number(numeroAtual)
    }
    else if(operacao == "/"){
        if(Number(numeroAtual) == 0){
            tela.innerText = ".." + "Não é possivel realizar esta conta.Tente outra vez😊"
            return
        }
        resultado = Number(numeroAnterior) / Number(numeroAtual)
    }
    // Parte da potencia (MOVIDA PARA O LUGAR CERTO)
    else if(operacao == "^"){
        resultado = Math.pow(Number(numeroAnterior), Number(numeroAtual))
    }
    //parte da porcentagem (CORRIGIDO ==)
    else if(operacao == "%"){
        resultado = Number(numeroAnterior) * Number(numeroAtual) / 100
    }

    let simbolo = operacao

    if (operacao == "*"){
    simbolo = "×"
    }
    else if (operacao == "/"){
    simbolo = "÷"
    }
    // simbolo da potencia
    else if(operacao == "^"){
        simbolo = "^"
    }
    // simbolo da porcentagem (CORRIGIDO ==)
    else if(operacao == "%"){
        simbolo = "%"
    }

expressao.innerText = numeroAnterior + "    " + simbolo + "    " + numeroAtual + " = "
    tela.innerText =  resultado

    numeroAnterior = ""
    operacao = ""
}

function Limpar(){
    const tela = document.getElementById("resultado")
    const expressao = document.getElementById("expressao")
    //pega a tela

    tela.innerText = ""
    expressao.innerText = ""
    numeroAnterior = ""
    operacao = ""
}