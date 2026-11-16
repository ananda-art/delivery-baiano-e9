// src/demo-pedido.js - monta pedidos com as classes Produto e Pedido
// Rodar na pasta do repositório: node src/demo-pedido.js
import * as Produto from "./models/Produto.js";
import * as Pedido from "./models/Pedido.js";

const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const acaraje = new Produto(1, "Acarajé", 1000, 30);
const moqueca = new Produto(2, "Moqueca de peixe", 6000, 20);
const sarapetel = new Produto(5, "Sarapetel", 3000, 15);
const xinxim = new Produto(6, "Xinxim de galinha", 2800, 40);
const bolinho = new Produto(4, "Bolinho de estudante", 1350, 0, false);
const pedido1 = new Pedido("Barra", 12);

pedido1.adicionarItem(acaraje, 2);
pedido1.adicionarItem(moqueca, 1);
pedido1.adicionarItem(xinxim, 1);

for (const item of pedido1.itens) {
    console.log(`${item.qtd} x ${item.produto.nome}`);
}

console.log(`Total: ${reais.format(pedido1.total() / 100)}`);

const pedido2 = new Pedido("Rio Vermelho", 19, "PRIMEIRA10", true);

pedido2.adicionarItem(sarapetel, 2);

console.log(`Pedido 2: ${reais.format(pedido2.total() / 100)}`);
console.assert(pedido1.total() === 11400, "pedido 1: R$ 114,00");
console.assert(pedido2.total() === 5900, "pedido 2: R$ 59,00 com o cupom");

// Tire o // de uma linha por vez para ver cada erro:
// pedido1.adicionarItem(bobo, 1);
// new Pedido("Pituba", 12).total();
// new Produto(7, "Cocada grande", -800, 10);