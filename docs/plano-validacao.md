# Plano de validação - Delivery Baiano (equipe EX)
## 1. Como a equipe valida
- Verificação: o npm test confere se o código faz o que foi especificado.
- Validação: cada requisito abaixo é conferido do jeito que a Dona Ju
e os clientes vão usar o sistema.
- Rodado em: 08/12/2026, por: Eros Tepes
## 2. Matriz de rastreabilidade
| ID | Requisito | Tipo | Critério de aceite | Como conferir | Resultado | Issue |
|---|---|---|---|---|---|---|
| RQ06 | Pedido com menos de R$ 30,00 em itens é recusado | funcional | Dado um cliente
logado, no horário, Quando ele pede 1 Acarajé e 1 Cocada (R$ 18,00) para a Barra, Então a
API responde 400 com "abaixo do mínimo" e o pedido não é gravado | npm test (cenário 3) e
um POST /pedidos com esses itens e o token de cliente | | |
| NF01 | Senha guardada só como hash | não funcional | Dado um cadastro novo, Quando abro
o data/usuarios.json, Então a senha digitada não aparece e o campo da senha começa com $2
| cadastrar pelo POST /auth/cadastro e abrir o data/usuarios.json | | |
| RQ01 | O cardápio mostra cada prato com nome, descrição e preço em reais | funcional | Dado um item, 
Quando abro o cardápio, Então vejo listado na tela os itens com os valores 
ao lado | olhando a lista no pedido.html ou dando um get/produtos | | |
| RQ03 | Só entrega nos bairros atendidos, cada um com a sua taxa | funcional | Dado um bairro,
Quando ele faz um pedido para entregar no Rio Vermelho, Então a função calcularTaxa adiciona a 
taxa de R$5,00| Rodar na pasta, node src/demo-pedido.js | | |
| RQ04 | Pedido fora do horário das 11h às 22h é recusado com mensagem | funcional | Dado um cliente
logado fora do horário, Quando ele pede 1 Bobó de camarão (R$ 35,00) para a Barra, Então a
API responde 400 com "pedidos só das 11h às 22h" e o pedido não é gravado | Rodar na pasta, node
src/testar-regras.js | | |
| RQ07 | PRIMEIRA10 dá 10% nos itens, só na primeira compra | funcional | Dado a primeira compra 
do cliente, Quando ele pede 3 Acarajés e 2 bolinhos de estudante (R$57,00 em itens) para Barra, 
Então é aplicado o cupom 10% de desconto seguindo o cálculo da função calcular desconto em 
src/regras.js | Rodar na pasta, node src/testar-regras.js | | |
| RQ09 | O pedido fica registrado com itens, quantidades, endereço, bairro, pagamento e 
valores | funcional | Dado o pedido, Quando enviado para o servidor, Então é registrado as 
informações do pedido em src/salvar-pedido.js | Rodar na pasta, node src/salvar-pedido.js | | |
| RQ12| A cozinha vê a fila de pedidos, do mais antigo para o mais novo | funcional | Dado o pedido, 
Quando registrado, Então é organizado e exibido por src/listar-pedidos.js | Rodar na pasta, node 
src/listar-pedidos.js | | |
| RQ13 | A cozinha muda o status: recebido, em preparo, saiu para entrega, entregue ou 
cancelado | funcional | Dado a cozinha, Quando mudar o status, Então é executado a função mudarStatus 
em controllers/PedidoController.js |  | | |
| NF01 | Senha guardada só como hash | não funcional | Dado um cadastro novo, Quando abro 
o data/usuarios.json, Então a senha digitada não aparece e o campo da senha começa com $2 | cadastrar 
pelo POST /auth/cadastro e abrir o data/usuarios.json | | |
| NF02 | Nenhum segredo no repositório: credenciais só no .env | não funcional | Dado um sigilo, 
Quando crio as credenciais, Então essas informações são armazenadas em um arquivo .env | ver aquivo 
.env criado | | |
| NF04 | Valores em centavos inteiros; R$ só na tela | não funcional | Dado o valor, Quando inteiro 
no código, Então é convertido atrás do number.format para reais na tela | Rodar npm test | | |


## 3. Resumo
- Passaram: __ de __
- Falharam: __ (issues: #__ )
- Ficam para o servidor (09 a 11/12): __
