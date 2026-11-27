-- db/seed.sql - os dados iniciais: bairros, cardápio, cupom e dois pedidos de exemplo
-- Rodar depois do schema.sql. Os ids nascem na ordem dos INSERT.

SET client_encoding TO 'UTF8';

INSERT INTO bairros (nome, taxa_entrega) VALUES
('Rio Vermelho', 500),
('Barra', 600),
('Pituba', 700),
('Itapuã', 900);

-- Mesma ordem do src/dados/cardapio.csv: o id 1 continua sendo o acarajé
INSERT INTO produtos (nome, descricao, preco_centavos, estoque_dia, ativo) VALUES
('Acarajé', 'Crocante bolinho de feijão-fradinho frito no azeite de dendê, recheado com vatapá, caruru, camarão seco e salada.', 1000, 30, true),
('Moqueca de peixe', 'Peixe Cação, azeite de dendê, leite de coco.', 6000, 20, true),
('Bobó de camarão', 'Camarões frescos cozidos em creme aveludado de mandioca, leite de coco e azeite de dendê.', 3550, 8, true),
('bolinho de estudante', 'Tradicional bolinho baiano feito com tapioca granulada, coco e leite de coco, frito e finalizado com açúcar e canela.', 1350, 0, false),
('Sarapatel', 'Clássico da culinária baiana à base de miúdos de porco cozidos em caldo aromático com hortelã, coentro e especiarias. Servido com farinha de mandioca.', 3000, 15, true),
('Xinxim de galinha', 'Frango macio cozido em um rico e cremoso molho à base de camarão seco, amendoim, castanha de caju, gengibre, leite de coco e azeite de dendê.', 2800, 40, true);

INSERT INTO cupons (codigo, percentual, apenas_primeira_compra) VALUES
('PRIMEIRA10', 10, true);

-- Dois pedidos de exemplo, para treinar SELECT e JOIN
-- Pedido 1: Joana, 3 acarajés para a Barra = 3000 + 600 = 3600
INSERT INTO pedidos (cliente, telefone, bairro_id, endereco, forma_pagamento,
subtotal_centavos, taxa_entrega_centavos, total_centavos)
VALUES ('Joana', '71999990000', 2, 'Rua das Flores, 10', 'pix', 3000, 600, 3600);
INSERT INTO itens_pedido (pedido_id, produto_id, quantidade, preco_unitario_centavos)
VALUES (1, 1, 3, 1000);

-- Pedido 2: Carlos, 1 Bobó e 2 Xinxim de galinha para Itapuã = 9150 + 900 = 10050
INSERT INTO pedidos (cliente, telefone, bairro_id, endereco, forma_pagamento,
subtotal_centavos, taxa_entrega_centavos, total_centavos, status)
VALUES ('Carlos', '71988887777', 4, 'Rua do Farol, 200', 'dinheiro', 9150, 900, 10050, 'em
preparo');

INSERT INTO itens_pedido (pedido_id, produto_id, quantidade, preco_unitario_centavos)

VALUES
(2, 3, 1, 3550),
(2, 6, 2, 2800);