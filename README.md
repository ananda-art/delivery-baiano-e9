# delivery-baiano-e9

# Baiana Jú
Sistema de pedidos de um delivery de comida baiana: o cliente monta o
pedido, a cozinha atualiza o status e a administradora cuida do cardápio.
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
## Situação
Sprint 1 - Cardápio no ar. Scrum Master: (Eros Tepes)
## Como contribuir
1. Atualize a main: `git switch main` e `git pull`.
2. Crie uma branch: `git switch -c feat/nome-curto` (ou `fix/nome-curto`).
3. Faça commits no formato `tipo: descrição` (feat, fix, docs, refactor, test, chore).
4. Envie a branch: `git push -u origin feat/nome-curto`.
5. Abra um pull request e peça a revisão de um colega.
6. Depois da aprovação, faça o merge e apague a branch.
## Como rodar

Na pasta do repositório:
npm install
npm start # monta dois pedidos com as classes
npm run dev # o mesmo, rodando de novo cada vez que salvar
npm test # confere as regras e o cardápio
node src/pedido-agora.js # um pedido com a hora de agora
## Bibliotecas
| Biblioteca | Versão | Para quê | Licença |
|---|---|---|---|
| dayjs | ^1.11.23 | data e hora do pedido em português | MIT |
## npm audit
Rodado em 17/11/2026: `found 0 vulnerabilities`.