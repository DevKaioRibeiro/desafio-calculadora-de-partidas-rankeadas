// Calcula o saldo e depois passa para a função de nível
let saldo = saldoVitorias(150, 20)
nivelJogador(saldo)

function saldoVitorias(numeroVitoria, numeroDerrota) {
  return numeroVitoria - numeroDerrota
}

function nivelJogador(nivel) {
    let medalha = ""

    if (nivel <= 10) {
        medalha = "FERRO"
    } else if (nivel >= 11 && nivel <= 20) {
        medalha = "BRONZE"
    } else if (nivel >= 21 && nivel <= 50) {
        medalha = "PRATA"
    } else if (nivel >= 51 && nivel <= 80) {
        medalha = "OURO"
    } else if (nivel >= 81 && nivel <= 90) {
        medalha = "DIAMANTE"
    } else if (nivel >= 91 && nivel <= 100) {
        medalha = "LENDÁRIO"
    } else {
        medalha = "IMORTAL"
    }

    console.log("O Herói tem saldo de " + nivel + " e está no nível " + medalha + ".")
}
