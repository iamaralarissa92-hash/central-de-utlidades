
// =========================================================
// FUNÇÕES DE CÁLCULO (Reaproveitadas das Etapas 1 e 2)
// =========================================================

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

function formatarMoeda(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

// =========================================================
// NAVEGAÇÃO ENTRE TELAS (DOM e Eventos)
// =========================================================

const telas = document.querySelectorAll(".tela");
const botoesNav = document.querySelectorAll(".btn-nav");
const botoesAcaoTela = document.querySelectorAll(".btn-abrir, .btn-voltar");

function mostrarTela(idTela) {
    telas.forEach(function (tela) {
        tela.classList.remove("ativa");
    });

    const telaAlvo = document.getElementById(idTela);
    if (telaAlvo) {
        telaAlvo.classList.add("ativa");
    }

    botoesNav.forEach(function (btn) {
        btn.classList.remove("ativo");
        if (btn.getAttribute("data-alvo") === idTela) {
            btn.classList.add("ativo");
        }
    });
}

botoesNav.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const alvo = botao.getAttribute("data-alvo");
        mostrarTela(alvo);
    });
});

botoesAcaoTela.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const alvo = botao.getAttribute("data-alvo");
        mostrarTela(alvo);
    });
});

// =========================================================
// 1. CALCULADORA DE DESCONTOS
// =========================================================

const formDescontos = document.getElementById("form-descontos");
const resultadoDescontos = document.getElementById("resultado-descontos");

formDescontos.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const preco = parseFloat(document.getElementById("desc-preco").value);
    const desconto = parseFloat(document.getElementById("desc-percentual").value);

    if (isNaN(preco) || preco <= 0 || isNaN(desconto) || desconto < 0 || desconto > 100) {
        resultadoDescontos.innerHTML = <p class="erro-texto">Erro: Informe um preço maior que zero e um desconto entre 0% e 100%.</p>;
        return;
    }

    const precoFinal = calcularValorFinalDesconto(preco, desconto);
    const economizado = preco - precoFinal;

    resultadoDescontos.innerHTML = `
        <h3>Resultado</h3>
        <div class="linha-resultado">
            <span>Preço original:</span>
            <strong>${formatarMoeda(preco)}</strong>
        </div>
        <div class="linha-resultado">
            <span>Desconto (${desconto}%):</span>
            <strong>${formatarMoeda(economizado)}</strong>
        </div>
        <div class="linha-resultado destaque-resultado">
            <span>Preço final:</span>
            <span>${formatarMoeda(precoFinal)}</span>
        </div>
    `;
});

// =========================================================
// 2. CALCULADORA DE PARCELAS
// =========================================================

const formParcelas = document.getElementById("form-parcelas");
const resultadoParcelas = document.getElementById("resultado-parcelas");

formParcelas.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const valorTotal = parseFloat(document.getElementById("parc-valor").value);
    const parcelas = parseInt(document.getElementById("parc-quantidade").value);

    if (isNaN(valorTotal) || valorTotal <= 0 || isNaN(parcelas) || parcelas <= 0) {
        resultadoParcelas.innerHTML = <p class="erro-texto">Erro: O valor total e a quantidade de parcelas devem ser maiores que zero.</p>;
        return;
    }

    const valorParcela = calcularValorParcela(valorTotal, parcelas);

    resultadoParcelas.innerHTML = `
        <h3>Resultado</h3>
        <div class="linha-resultado">
            <span>Valor total:</span>
            <strong>${formatarMoeda(valorTotal)}</strong>
        </div>
        <div class="linha-resultado">
            <span>Quantidade de parcelas:</span>
            <strong>${parcelas}x</strong>
        </div>
        <div class="linha-resultado destaque-resultado">
            <span>Valor de cada parcela:</span>
            <span>${formatarMoeda(valorParcela)}</span>
        </div>
    `;
});

// =========================================================
// 3. SIMULADOR DE INVESTIMENTOS
// =========================================================

const formInvestimentos = document.getElementById("form-investimentos");
const resultadoInvestimentos = document.getElementById("resultado-investimentos");

formInvestimentos.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const inicial = parseFloat(document.getElementById("inv-inicial").value);
    const aporte = parseFloat(document.getElementById("inv-aporte").value);
    const taxa = parseFloat(document.getElementById("inv-taxa").value);
    const meses = parseInt(document.getElementById("inv-meses").value);

    if (isNaN(inicial) || inicial < 0 || isNaN(aporte) || aporte < 0 || isNaN(taxa) || taxa < 0 || isNaN(meses) || meses <= 0) {
        resultadoInvestimentos.innerHTML = <p class="erro-texto">Erro: Verifique os valores. O período deve ser maior que zero e os valores não podem ser negativos.</p>;
        return;
    }

    const saldoFinal = simularEvolucaoInvestimento(inicial, aporte, taxa, meses);
    const totalInvestido = inicial + (aporte * meses);
    const rendimentoObtido = saldoFinal - totalInvestido;

    resultadoInvestimentos.innerHTML = `
        <h3>Resultado da Simulação</h3>
        <div class="linha-resultado">
            <span>Total investido:</span>
            <strong>${formatarMoeda(totalInvestido)}</strong>
        </div>
        <div class="linha-resultado">
            <span>Rendimento obtido:</span>
            <strong>${formatarMoeda(rendimentoObtido)}</strong>
        </div>
        <div class="linha-resultado destaque-resultado">
            <span>Saldo final:</span>
            <span>${formatarMoeda(saldoFinal)}</span>
        </div>
    `;
});

// =========================================================
// 4. DIVISOR DE DESPESAS (Array de Objetos + DOM)
// =========================================================

const despesas = [];
const formAdicionarDespesa = document.getElementById("form-adicionar-despesa");
const listaDespesasEl = document.getElementById("lista-despesas");
const mensagemDespesaEl = document.getElementById("mensagem-despesa");
const inputPessoasEl = document.getElementById("desp-pessoas");
const btnCalcularDivisao = document.getElementById("btn-calcular-divisao");
const resultadoDespesas = document.getElementById("resultado-despesas");

function renderizarListaDespesas() {
    listaDespesasEl.innerHTML = "";

    if (despesas.length === 0) {
        listaDespesasEl.innerHTML = <li class="item-vazio">Nenhuma despesa adicionada ainda.</li>;
        return;
    }

    for (let i = 0; i < despesas.length; i++) {
        const item = document.createElement("li");
        item.innerHTML = `
            <span><strong>${despesas[i].descricao}</strong> — ${formatarMoeda(despesas[i].valor)}</span>
            <button type="button" class="btn-remover" onclick="removerDespesa(${i})">Remover</button>
        `;
        listaDespesasEl.appendChild(item);
    }
}

function atualizarResultadoDivisao() {
    if (despesas.length === 0) {
        resultadoDespesas.innerHTML = <p class="placeholder-resultado">Adicione pelo menos uma despesa para calcular a divisão.</p>;
        return;
    }

    const pessoas = parseInt(inputPessoasEl.value);
    if (isNaN(pessoas) || pessoas <= 0) {
        resultadoDespesas.innerHTML = <p class="erro-texto">Erro: A quantidade de pessoas deve ser maior que zero.</p>;
        return;
    }

    const totalDespesas = calcularTotalDespesas(despesas);
    const valorPorPessoa = dividirConta(totalDespesas, pessoas);

    let itensResumoHTML = "";
    for (let i = 0; i < despesas.length; i++) {
        itensResumoHTML += <li>${despesas[i].descricao}: ${formatarMoeda(despesas[i].valor)}</li>;
    }

    resultadoDespesas.innerHTML = `
        <h3>Resultado</h3>
        <div class="linha-resultado">
            <span>Total das despesas:</span>
            <strong>${formatarMoeda(totalDespesas)}</strong>
        </div>
        <div class="linha-resultado">
            <span>Quantidade de pessoas:</span>
            <strong>${pessoas}</strong>
        </div>
        <div class="linha-resultado destaque-resultado">
            <span>Valor por pessoa:</span>
            <span>${formatarMoeda(valorPorPessoa)}</span>
        </div>
        <div class="detalhe-lista">
            <strong>Detalhamento das despesas:</strong>
            <ul>${itensResumoHTML}</ul>
        </div>
    `;
}

formAdicionarDespesa.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mensagemDespesaEl.textContent = "";

    const descricaoInput = document.getElementById("desp-descricao");
