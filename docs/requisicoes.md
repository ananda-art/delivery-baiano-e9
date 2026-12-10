# Requisições da API (Aula 16)

Conferido de novo em 30/11, depois das camadas (Aula 20): as 11 deram o mesmo resultado.

Ligar o servidor: `npm run api`. Testar em outro terminal, no Git Bash.

| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| 1 | `curl -i localhost:3000/produtos` | 200, os 5 pratos ativos | Sim |
| 2 | `curl -i localhost:3000/produtos/3` | 200, o Bobó | Sim |
| 3 | `curl -i localhost:3000/produtos/50` | 404, prato 50 não existe | Sim |
| 4 | `POST /pedidos` com 3 acarajés para a Barra às 12h | 201, total 3600 | Sim |
| 5 | `POST /pedidos` para Liberdade | 400, não entregamos em Liberdade | Sim |
| 6 | `POST /pedidos` com o prato 99 | 400, prato 99 não existe | Sim |
| 7 | `curl -i localhost:3000/pedidos/1` | 200, o pedido 1 | Sim |
| 8 | `curl -i localhost:3000/pedidos/999` | 404, pedido 999 não existe | Sim |
| 9 | `PATCH /pedidos/1/status` com "saiu para entrega" | 200, o pedido com o status novo | Sim |
| 10 | `PATCH /pedidos/1/status` com "voando" | 400, status inválido | Sim |
| 11 | `PATCH /pedidos/999/status` com "entregue" | 404, pedido 999 não existe | Sim |

## Os comandos completos

```bash
curl -i -X POST localhost:3000/pedidos \
-H "Content-Type: application/json" \
-d '{"cliente":"Joana","bairro":"Barra","hora":12,"itens":[{"id":1,"qtd":3}]}'
curl -i -X PATCH localhost:3000/pedidos/1/status \
-H "Content-Type: application/json" \
-d '{"status":"saiu para entrega"}'
```

## Login (Aula 24)

| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| L1 | POST /auth/cadastro com Joana, senha acaraje123 | 201, perfil cliente, sem senha | Sim |
| L2 | o mesmo cadastro de novo | 400, e-mail já cadastrado | Sim |
| L3 | cadastro com "perfil": "admin" no corpo | 201, perfil cliente | Sim |
| L4 | cadastro com a senha 123 | 400, pelo menos 8 caracteres |Sim|
| L5 | POST /auth/login com a senha certa | 200, token | Sim |
| L6 | POST /auth/login com a senha errada | 401, e-mail ou senha inválidos | Sim |
| L7 | GET /auth/eu sem token | 401, faça login para continuar | Sim |
| L8 | GET /auth/eu com o token | 200, Joana sem a senha | Sim |

## Perfis e ataques (Aula 25)

As 11 da Aula 16 agora precisam de token: cliente para criar e ver o pedido,
cozinha ou admin para mudar o status.
| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| P1 | POST /pedidos sem token | 401, faça login para continuar | Sim |
| P2 | POST /pedidos com o token da Joana | 201, o pedido com o usuarioId da Joana | Sim |
| P3 | POST /pedidos com o token da cozinha | 403, seu perfil não tem permissão | Sim |
| P4 | GET /pedidos/meus com o token da Joana | 200, só os pedidos dela | Sim |
| P5 | GET /pedidos/1 com o token do Carlos | 403, esse pedido não é seu | Sim |
| P6 | GET /pedidos/1 com o token da cozinha | 200, o pedido 1 | Sim |
| P7 | GET /pedidos (a fila) com o token da Joana | 403 | Sim |
| P8 | GET /pedidos (a fila) com o token da cozinha | 200, a fila | Sim |
| P9 | PATCH /pedidos/1/status com o token da Joana | 403 | Sim |
| P10 | PATCH /pedidos/1/status com o token da cozinha, "em preparo" | 200, status novo | Sim |
| P11 | GET /relatorios/pedidos.csv com o token da cozinha | 403 | Sim |
| P12 | GET /relatorios/pedidos.csv com o token da Ju | 200, a planilha | Sim |
| A1 | login com e-mail e senha ' OR '1'='1 | 401, e-mail ou senha inválidos | Sim |
| A2 | cadastro com nome <script>alert(1)</script> | 400, nome inválido | Sim |
| A3 | cadastro com o e-mail beto-sem-arroba | 400, e-mail inválido | Sim |
| A4 | pedido com "itens": [null] (antes dava 500) | 400, item inválido | Sim |
| A5 | pedido com "qtd": "3", em texto | 400, item inválido | Sim |
| A6 | cadastro com "perfil": "admin" no corpo | 201, perfil cliente | Sim |
| A7 | login com "email": {"$ne": null} | 401, e-mail ou senha inválidos | Sim |
| A8 | pedido com cliente =HYPERLINK("x") | 400, nome do cliente inválido | Sim |