// src/salvar-pedido.js - monta um pedido com as classes e grava no arquivo
// Rodar na pasta do repositório: node src/salvar-pedido.js
import Produto from "./models/Produto.js";
import Pedido from "./models/Pedido.js";
import { salvar } from "./repositories/pedidoArquivoRepository.js";

const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const acaraje = new Produto(1, "Acarajé", 1000, 30);
const moqueca = new Produto(2, "Moqueca de peixe", 6000, 20);
const xinxim = new Produto(6, "Xinxim de galinha", 2800, 40);

const pedido = new Pedido("Barra", 12);
pedido.adicionarItem(acaraje, 2);
pedido.adicionarItem(moqueca, 1);
pedido.adicionarItem(xinxim, 1);

const gravado = await salvar({ cliente: "Joana Santos", ...pedido.paraObjeto() });
console.log(`Pedido ${gravado.id} gravado: ${gravado.itens.length} pratos,
${reais.format(gravado.total / 100)}`);