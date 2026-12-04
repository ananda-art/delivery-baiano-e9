## 1. Os dados pessoais que o sistema guarda
| Dado | Onde fica | Para quê | Base legal | Quem vê | Até quando |
|---|---|---|---|---|---|
| e-mail | data/usuarios.json | entrar no sistema (login) | execução do contrato | o próprio cliente | enquanto a conta existir |
| nome | data/usuarios.json | identificar a conta, o entendimento e a entrega | execução do contrato | o próprio cliente, entregador e o atendente | enquanto a a conta existir |
| telefone | data/usuarios.json |confirmações e detalhes sobre o pedido|execução do contrato | o próprio cliente, o entregador e o atendente | enquanto a conta existir |
| endereço de entrega | data/usuarios.json |calcular frete e entregar as encomendas | execução do contrato | o próprio cliente, operação e o entregador| enquanto a conta estiver ativa e houver entregas  |
| senha (só o hash) | data/usuarios.json | validar a senha e o login |execução do contrato|sistema na autenticação | enquanto a conta existir |

## 2. O que a equipe pode deixar de guardar 
Concordamos que todos os dados da tabela são necessários, porém Depois de muito tempo sem fazer login, daria para apagar telefone e endereço, porque podem ficar desatualizados, deixando só e-mail e nome. Quando a pessoa voltasse a logar, apareceria uma mensagem pedindo para conferir e atualizar o cadastro.

## 3. Como o cliente pede para ver, corrigir ou apagar os dados dele
- Ver os dados: Pela conta ( "Meus dados" /" Meros pedidos"), Como GET /pedidos/meus.
- Corrigir: pedir para a Equipe atualizar o cadastro em data/usuarios.Json.
- Apagar: rota DELETE /auth/conta

## 4. O que nunca sai do sistema
- O relatório CSV é só para a admin e não leva e-mail nem telefone dos clientes.
- Prints de tela com dados de clientes, senhas, planilhas baixadas e os arquivos da pasta `data/` nunca devem ser mandados em grupos de WhatsApp nem subidos para o GitHub.
- Veja também a [Seção 5 – Dados dos clientes](politica-seguranca.md#5-dados-dos-clientes).

## 5. Consentimento
- O que o cliente aceita: para criar a conta, o cliente precisa aceitar o aviso de privacidade marcando a opção de aceite. Sem isso o cadastro não passa.
- Onde está o aviso?  No `public/privacidade.html`.
- Prova do aceite: o sistema guarda no cadastro qual versão do aviso foi aceita (ex.: `2026-12-04`) e a data/hora exata do aceite.
- Conta da cozinha e da admin: essas contas são criadas pelo terminal e ficam sem consentimento (`null`), porque para quem trabalha no Delivery a base legal é o contrato de trabalho e não o consentimento.

## 6. Excluir a conta
(o que é apagado, o que fica e por quê; o que acontece com o login e com
os pedidos; quanto tempo isso leva)

## 7. Auditoria
| Campo | Exemplo | Por que guardar |
|---|---|---|
| em | | |
| usuarioId | | |
| caminho | | |
| status | | |
| ip | | |
O que nunca entra na auditoria:
Quem pode ler:
Por quanto tempo fica:
