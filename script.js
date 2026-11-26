function calcularValorFinalDesconto(precoOriginal, percentualDesconto) {
    const valorEconomizado = precoOriginal * (percentualDesconto / 100);
    return precoOriginal - valorEconomizado;
}

function calcularValorParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

function simularEvolucaoInvestimento(valorInicial, aporteMensal, taxaMensal, meses) {
    let saldo = valorInicial;
    const taxaDecimal = taxaMensal / 100;

    for (let i = 1; i <= meses; i++) {
        saldo += saldo * taxaDecimal;
        saldo += aporteMensal;
    }

    return saldo;
}

function dividirConta(totalDespesas, quantidadePessoas) {
    return totalDespesas / quantidadePessoas;
}

function ferramentaDescontos() {
    const preco = parseFloat(prompt("Calculadora de Descontos - Preço original (R$):"));
    const desconto = parseFloat(prompt("Percentual de desconto (%):"));

    if (isNaN(preco) || preco <= 0 || isNaN(desconto) || desconto < 0 || desconto > 100) {
        alert("Erro: Informe um preço maior que zero e um desconto entre 0 e 100.");
        return;
    }

    const precoFinal = calcularValorFinalDesconto(preco, desconto);
    const economizado = preco - precoFinal;

    alert("Preço original: R$ " + preco.toFixed(2) + "\nDesconto (" + desconto + "%): R$ " + economizado.toFixed(2) + "\nPreço final: R$ " + precoFinal.toFixed(2));
}

function ferramentaParcelas() {
    const valorTotal = parseFloat(prompt("Calculadora de Parcelas - Valor total (R$):"));
    const parcelas = parseInt(prompt("Quantidade de parcelas:"));

    if (isNaN(valorTotal) || valorTotal <= 0 || isNaN(parcelas) || parcelas <= 0) {
        alert("Erro: Valor e parcelas devem ser maiores que zero.");
        return;
    }

    const valorParcela = calcularValorParcela(valorTotal, parcelas);

    alert("Valor total: R$ " + valorTotal.toFixed(2) + "\nParcelas: " + parcelas + "x\nValor de cada parcela: R$ " + valorParcela.toFixed(2));
}

function ferramentaInvestimentos() {
    const inicial = parseFloat(prompt("Simulador de Investimentos - Valor inicial (R$):"));
    const aporte = parseFloat(prompt("Aporte mensal (R$):"));
    const taxa = parseFloat(prompt("Taxa de rendimento mensal (%):"));
    const meses = parseInt(prompt("Período em meses:"));

    if (isNaN(inicial) || inicial < 0 || isNaN(aporte) || aporte < 0 || isNaN(taxa) || taxa < 0 || isNaN(meses) || meses <= 0) {
        alert("Erro: Verifique os valores. O período deve ser maior que zero e os valores não podem ser negativos.");
        return;
    }

    const saldoFinal = simularEvolucaoInvestimento(inicial, aporte, taxa, meses);
    const totalInvestido = inicial + (aporte * meses);
    const rendimentoObtido = saldoFinal - totalInvestido;

    alert("Total investido: R$ " + totalInvestido.toFixed(2) + "\nRendimento obtido: R$ " + rendimentoObtido.toFixed(2) + "\nSaldo final: R$ " + saldoFinal.toFixed(2));
}

function ferramentaDivisorDespesas() {
    let totalDespesas = 0;
    let valorDespesa = 0;

    do {
        valorDespesa = parseFloat(prompt("Divisor de Despesas - Valor da despesa (ou 0 para encerrar):"));

        if (isNaN(valorDespesa) || valorDespesa < 0) {
            alert("Valor inválido! Digite um número positivo ou 0 para encerrar.");
        } else if (valorDespesa > 0) {
            totalDespesas += valorDespesa;
        }
    } while (valorDespesa !== 0);

    if (totalDespesas === 0) {
        alert("Nenhuma despesa foi informada.");
        return;
    }

    const pessoas = parseInt(prompt("Total acumulado: R$ " + totalDespesas.toFixed(2) + "\nQuantidade de pessoas:"));

    if (isNaN(pessoas) || pessoas <= 0) {
        alert("Erro: A quantidade de pessoas deve ser maior que zero.");
        return;
    }

    const valorPorPessoa = dividirConta(totalDespesas, pessoas);

    alert("Total das despesas: R$ " + totalDespesas.toFixed(2) + "\nPessoas: " + pessoas + "\nValor por pessoa: R$ " + valorPorPessoa.toFixed(2));
}

function iniciarSistema() {
    let opcao = "";

    do {
        opcao = prompt("CENTRAL DE UTILIDADES\n1 - Calculadora de Descontos\n2 - Calculadora de Parcelas\n3 - Simulador de Investimentos\n4 - Divisor de Despesas\n0 - Sair");

        if (opcao === null) {
            break;
        }

        switch (opcao) {
            case "1":
                ferramentaDescontos();
                break;
            case "2":
                ferramentaParcelas();
                break;
            case "3":
                ferramentaInvestimentos();
                break;
            case "4":
                ferramentaDivisorDespesas();
                break;
            case "0":
                alert("Encerrando a Central de Utilidades.");
                break;
            default:
                alert("Opção inválida! Escolha de 0 a 4.");
        }
    } while (opcao !== "0");
}

iniciarSistema();