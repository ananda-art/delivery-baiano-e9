## 1. Os dados pessoais que o sistema guarda
| Dado | Onde fica | Para quê | Base legal | Quem vê | Até quando |
|---|---|---|---|---|---|
| e-mail | data/usuarios.json | entrar no sistema (login) | execução do contrato | o próprio cliente | enquanto a conta existir |
| nome | data/usuarios.json | identificar a conta,o entendimentoe a entrega | execuçãodo contrato | o próprio cliente, entregador e o atendente | enquantoa a conta existir |
| telefone | data/usuarios.json |confirmações e detalhes sobre o pedido|execução do contrato | o próprio cliente, o entregador e o atendente | enquanto a conta existir |
| endereço de entrega | data/usuarios.json |calcular frete e entregar as encomendas | execução do contrato | o próprio cliente, operação e o entregador| enquanto a conta estiver ativa e houver entregas  |
| senha (só o hash) | data/usuarios.json | validar a senha e o login |execução do contrato|sistema de autenticação | enquanto a conta existir |
## 2. O que a equipe pode deixar de guardar 
Concordamos que todos os dados da tabela são necessários, porém Depois de muito tempo sem fazer login, daria para apagar telefone e endereço, porque podem ficar desatualizados, deixando só e-mail e nome. Quando a pessoa voltasse a logar, apareceria uma mensagem pedindo para conferir e atualizar o cadastro.

## 3. Como o cliente pede para ver, corrigir ou apagar os dados dele
- Ver os dados: Pela conta ( "Meus dados" /" Meros pedidos"), Como GET /pedidos/meus.
- Corrigir: pedir para a Equipe atualizar o cadastro em data/usuarios.Json.
- Apagar: rota DELETE /auth/conta

## 4. O que nunca sai do sistema
(prints, planilhas, grupos de WhatsApp: ligue com a seção 5 da política de segurança)

## 5. Consentimento
(o que o cliente aceita, onde está o aviso, o que o sistema guarda como prova
do aceite, e por que a conta da cozinha não tem consentimento)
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
