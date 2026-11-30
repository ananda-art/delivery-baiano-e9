# delivery-baiano-e9

# Baiana Jú
Sistema de pedidos de um delivery de comida baiana: o cliente monta o pedido, a cozinha atualiza o status e a administradora cuida do cardápio.

## Regras da Dona Jú
- Pedido mínimo de R$ 30,00 nos itens, sem contar a taxa de entrega.
- Cupom PRIMEIRA10: 10% de desconto nos itens, só na primeira compra.
- Entrega só nos bairros atendidos, cada um com a sua taxa.
- Pedidos das 11h às 22h.
- Pagamento em dinheiro ou Pix, na entrega.

## Integrantes
| Nome | Usuário no GitHub |
|---|---|
|Ananda de Araújo Trindade|ananda-art|
|Eros Tepes Santana|Tepes69|
|Rafaela dos Santos Brito|rafaeladsbrito15-pixel|

## Como rodar
1. Instale o Node.js 24 e confira com `node -v`.
2. Clone o repositório: `git clone https://github.com/ananda-art/delivery-baiano-e9.git`
3. Entre na pasta: `cd delivery-baiano-e9`

Na pasta do repositório:

    npm install
    npm start                    # monta dois pedidos com as classes
    npm run dev                  # o mesmo, rodando de novo cada vez que salvar
    npm test                     # confere as regras e o cardápio
    node src/pedido-agora.js     # um pedido com a hora de agora

## Situação
| Sprint | Nome | Status | Scrum Master |
|---|---|---|---|
| Sprint 1 | Cardápio no ar | Concluída em 04/11/2026 | Eros Tepes |
| Sprint 2 | Lógica e Integração | 05/11/2026 - em andamento | Ananda de Araújo |

## Como contribuir
1. Atualize a main: `git switch main` e `git pull`.
2. Crie uma branch: `git switch -c feat/nome-curto` (ou `fix/nome-curto`).
3. Faça commits no formato `tipo: descrição` (feat, fix, docs, refactor, test, chore).
4. Envie a branch: `git push -u origin feat/nome-curto`.
5. Abra um pull request e peça a revisão de um colega.
6. Depois da aprovação, faça o merge e apague a branch.

## Bibliotecas
| Biblioteca | Versão | Para quê | Licença |
|---|---|---|---|
| dayjs | ^1.11.23 | data e hora do pedido em português | MIT |

## npm audit
Rodado em 17/11/2026: `found 0 vulnerabilities`.

## Pedidos em arquivo
Os pedidos ficam em data/pedidos.json (fora do Git: cada máquina tem os seus).

    node src/salvar-pedido.js    # grava um pedido novo, com o próximo número
    node src/listar-pedidos.js   # mostra os pedidos gravados
    node src/relatorios/exportarCsv.js   # gera data/relatorio-pedidos.csv para abrir no Excel

## Testes manuais (Aula 14)
| # | O que fiz | Esperado | Deu certo? |
|---|---|---|---|
| 1 | Apaguei a pasta data e rodei node src/listar-pedidos.js | 0 pedido(s) no arquivo | Sim |
| 2 | node src/salvar-pedido.js | Pedido 1 gravado: 3 pratos, R$ 114,00 | Sim |
| 3 | node src/salvar-pedido.js de novo | Pedido 2 gravado | Sim |
| 4 | Fechei o terminal, abri outro e rodei node src/listar-pedidos.js | 2 pedido(s) no arquivo, #1 e #2 | Sim |
| 5 | Busquei o pedido 99 | O pedido 99 não existe | Sim |

## Banco de dados (PostgreSQL)
Para testar sem instalar nada: db-fiddle.com, Database PostgreSQL 17.
Cole o `db/schema.sql` e, embaixo, o `db/seed.sql` no painel Schema SQL,
as consultas do `db/consultas.sql` no Query SQL, e clique em Run.
Na máquina, precisa do PostgreSQL 16 ou mais novo e do pgAdmin 4.
1. No pgAdmin: Databases > Create > Database, nome `delivery`.
2. Botão direito no `delivery` > Query Tool > Open File > `db/schema.sql` > F5.
3. Open File > `db/seed.sql` > F5.
4. Para conferir: `db/consultas.sql`, uma consulta por vez.
Para recomeçar do zero, rode o `schema.sql` e o `seed.sql` de novo.
Pelo psql (SQL Shell, no Windows), as barras do caminho são `/`:
\c delivery
\i 'D:/projetos/delivery-baiano-e9/db/schema.sql'
\i 'D:/projetos/delivery-baiano-e9/db/seed.sql'