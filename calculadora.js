function verificar(){
    let preco = document.getElementById("inum")
    let parc = document.getElementById("parcela")
    let res = document.getElementById("res")

    if(preco.value.length == 0 || parc.value.length == 0 || parc.value > 24 || 
        parc.value < 1){
        window.alert('[ERRO] Verifica os campos.')
    }else{
        let vista = Number(preco.value)
        let np = Number(parc.value)

        let valorParc = vista/np
        let valorJuros = vista + (vista * 0.05)
        let juros = valorJuros/np

        if(np <= 5){
            res.innerHTML= `Valor das parcelas <strong>sem Juros</strong> R$ ${valorParc.toFixed(2)} reais.`

        }if(np >= 6){
            res.innerHTML= `O valor total <strong>com juros</strong> R$ ${valorJuros}. Parcelas de R$ ${juros.toFixed(2)} reais <br> com 5% de juros.`
        }

    }
}