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

function calcularTotalDespesas(listaDespesas) {
    let soma = 0;
    for (let i = 0; i < listaDespesas.length; i++) {
        soma += listaDespesas[i].valor;
    }
    return soma;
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
    const despesas = [];
    let continuar = "";

    do {
        const descricao = prompt("Divisor de Despesas\nInforme a descrição da despesa (ex: Pizza, Bebida):");
        if (descricao === null || descricao.trim() === "") {
            alert("Descrição inválida! Informe um nome para a despesa.");
            continue;
        }

        const valor = parseFloat(prompt("Informe o valor da despesa '" + descricao + "' (R$):"));
        if (isNaN(valor) || valor <= 0) {
            alert("Valor inválido! Informe um número maior que zero.");
            continue;
        }

        const novaDespesa = {
            descricao: descricao.trim(),
            valor: valor
        };
        despesas.push(novaDespesa);

        continuar = prompt("Deseja adicionar outra despesa? (S para Sim / N para Não)");
    } while (continuar !== null && continuar.toUpperCase() === "S");

    if (despesas.length === 0) {
        alert("Nenhuma despesa foi registrada.");
        return;
    }

    const totalDespesas = calcularTotalDespesas(despesas);
    const pessoas = parseInt(prompt("Total acumulado: R$ " + totalDespesas.toFixed(2) + "\nQuantidade de pessoas para dividir:"));

    if (isNaN(pessoas) || pessoas <= 0) {
        alert("Erro: A quantidade de pessoas deve ser maior que zero.");
        return;
    }

    const valorPorPessoa = dividirConta(totalDespesas, pessoas);

    let resumoItens = "--- Despesas Registradas ---\n";
    for (let i = 0; i < despesas.length; i++) {
        resumoItens += "- " + despesas[i].descricao + ": R$ " + despesas[i].valor.toFixed(2) + "\n";
    }

    alert(
        resumoItens +
        "\nTotal das despesas: R$ " + totalDespesas.toFixed(2) +
        "\nQuantidade de pessoas: " + pessoas +
        "\nValor por pessoa: R$ " + valorPorPessoa.toFixed(2)
    );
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
