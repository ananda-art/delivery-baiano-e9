// src/dados/cardapio.js - o cardápio da Dona Ju como array de objetos
// preco em centavos; estoque: quantos tem hoje; ativo: aparece no cardápio hoje

const CARDAPIO = [
{ id: 1, nome: "Acarajé", preco: 1000, estoque: 30, ativo: true },
{ id: 2, nome: "Moqueca de peixe", preco: 6000, estoque: 20, ativo: true },
{ id: 3, nome: "Bobó de camarão", preco: 3550, estoque: 8, ativo: true },
{ id: 4, nome: "Bolinho de estudante", preco: 1350, estoque: 0, ativo: false },
{ id: 5, nome: "Sarapetel", preco: 3000, estoque: 15, ativo: true },
{ id: 6, nome: "Xinxim de galinha", preco: 2800, estoque: 40, ativo: true },
];
// Devolve o produto com esse id, ou undefined se não existir
function buscarProduto(id) {
return CARDAPIO.find((produto) => produto.id === id);
}
// Devolve só os produtos ativos hoje
function listarAtivos() {
return CARDAPIO.filter((produto) => produto.ativo);
}
module.exports = { CARDAPIO, buscarProduto, listarAtivos };