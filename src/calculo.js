// src/calculo.js - o total de um pedido do delivery
// Dinheiro sempre em centavos inteiros. R$ só na hora de mostrar.


const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
// Preços do cardápio, em centavos

const PRECO_ACARAJE = 1000;
const PRECO_MOQUECA_DE_PEIXE = 6000;
const PRECO_BOBO_DE_CAMARAO = 3500;
// O pedido: quantas unidades de cada prato
const qtdAcaraje = 2;
const qtdMoqueca = 1;
const qtdBobo = 1;
// Subtotal dos itens
const subtotal = PRECO_ACARAJE * qtdAcaraje + PRECO_MOQUECA_DE_PEIXE * qtdMoqueca + PRECO_BOBO_DE_CAMARAO *
qtdBobo;
console.log(`Itens: ${reais.format(subtotal / 100)}`);


// taxa e total: integrante 2



// regras do pedido: integrante 3