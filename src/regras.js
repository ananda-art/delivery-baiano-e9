// src/regras.js - as regras do pedido da Dona Ju, em funções
// Dinheiro sempre em centavos inteiros.
// Nenhuma função daqui escreve na tela: recebe dados e devolve um resultado.
// Preços do cardápio da equipe, em centavos, na mesma ordem do index.html
const PRECOS = [1000, 6000, 3550, 1350, 3000, 2800];
const PEDIDO_MINIMO = 3000;
// Soma preço vezes quantidade, prato por prato
function calcularSubtotal(precos, qtds) {
let subtotal = 0;
for (let i = 0; i < precos.length; i++) {
subtotal += precos[i] * qtds[i];
}
return subtotal;
}
// Taxa de entrega pelo bairro; 0 quer dizer que não entregamos lá
function calcularTaxa(bairro) {
switch (bairro) {
case "Rio Vermelho":
return 500;
case "Barra":
return 600;
case "Pituba":
return 700;
case "Itapuã":
return 900;
default:
return 0;
}
}
// Cupom PRIMEIRA10: 10% nos itens, só na primeira compra
function calcularDesconto(subtotal, cupom, primeiraCompra) {
    const valeCupom = cupom === "PRIMEIRA10" && primeiraCompra;
    return valeCupom ? Math.round((subtotal * 10) / 100) : 0;
} // integrante 3

// Pedidos das 11h às 22h; 22h em ponto já recusa
function dentroDoHorario(hora) {
return hora >= 11 && hora < 22;
}
// Devolve o motivo da recusa, ou "" quando o pedido pode seguir
function motivoDaRecusa(pedido) {
    if (calcularTaxa(pedido.bairro) === 0) {
        return `não entregamos em ${pedido.bairro}`;
    }
    if (!dentroDoHorario(pedido.hora)) {
        return "pedidos só das 11h às 22h";
    }
    if (calcularSubtotal(PRECOS, pedido.qtds) < PEDIDO_MINIMO) {
        return "abaixo do mínimo de R$ 30,00 em itens";
    }
    return "";
} // integrante 3

// Total: itens, menos o desconto, mais a taxa de entrega


function calcularTotal(pedido) {
const subtotal = calcularSubtotal(PRECOS, pedido.qtds);
const desconto = calcularDesconto(subtotal, pedido.cupom, pedido.primeiraCompra);
const taxa = calcularTaxa(pedido.bairro);
return subtotal - desconto + taxa;
}

const pedido = { qtds: [2, 1, 0, 0, 0, 1], bairro: "Barra", hora: 12, primeiraCompra:
false, cupom: "" };
pedido.bairro; // "Barra"
pedido.qtds; // [2, 1, 0, 0, 0, 1]

module.exports = {
calcularSubtotal,
calcularTaxa,
calcularDesconto,
dentroDoHorario,

motivoDaRecusa,
calcularTotal,
};