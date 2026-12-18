# Baiana Jú (`delivery-baiano-e9`)

Sistema de pedidos de um delivery de comida baiana: o cliente monta o pedido, a cozinha atualiza o status e a administradora cuida do cardápio.

## Regras da Dona Jú

- Pedido mínimo de R$ 30,00 nos itens, sem contar a taxa de entrega.
- Cupom `PRIMEIRA10`: 10% de desconto nos itens, só na primeira compra.
- Entrega só nos bairros atendidos, cada um com a sua taxa.
- Pedidos das 11h às 22h.
- Pagamento em dinheiro ou Pix, na entrega.

## Como rodar

1. Instale o Node.js 24 e confira com `node -v`.
2. Clone o repositório e entre na pasta:

```bash
git clone https://github.com/ananda-art/delivery-baiano-e9.git
cd delivery-baiano-e9
```

3. Instale as dependências:

```bash
npm install
```

### Configuração (`.env`)

O segredo que assina o token do login fica no arquivo `.env`, que não vai para o Git. Sem o `.env`, o servidor não liga e avisa o que falta.

Na primeira vez, em cada máquina, rode na pasta do repositório:

```bash
cp .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

> **Windows (CMD):** use `copy .env.example .env` no lugar de `cp`. No Git Bash ou PowerShell, `cp` funciona normalmente.

Cole o resultado gerado na variável `JWT_SEGREDO` dentro do `.env`.

### Comandos principais

```bash
npm start                    # monta dois pedidos com as classes
npm run dev                  # o mesmo, rodando de novo cada vez que salvar
npm test                     # confere as regras e o cardápio
node src/pedido-agora.js     # um pedido com a hora de agora
```

## Pedidos em arquivo

Os pedidos ficam em `data/pedidos.json` (fora do Git: cada máquina tem os seus).

```bash
node src/salvar-pedido.js            # grava um pedido novo, com o próximo número
node src/listar-pedidos.js           # mostra os pedidos gravados
node src/relatorios/exportarCsv.js   # gera data/relatorio-pedidos.csv para abrir no Excel
```

## Banco de dados (PostgreSQL)

### Testar sem instalar nada

Acesse [db-fiddle.com](https://www.db-fiddle.com/) e selecione **PostgreSQL 17**:

1. Cole o conteúdo de `db/schema.sql` e, logo abaixo, o de `db/seed.sql` no painel *Schema SQL*.
2. Cole as consultas de `db/consultas.sql` no painel *Query SQL* e clique em **Run**.

### Rodar na máquina (PostgreSQL 16+ e pgAdmin 4)

1. No pgAdmin: `Databases > Create > Database`, com o nome `delivery`.
2. Clique com o botão direito em `delivery > Query Tool > Open File > db/schema.sql` e aperte `F5`.
3. Vá em `Open File > db/seed.sql` e aperte `F5`.
4. Para conferir, abra `db/consultas.sql` e execute uma consulta por vez.

*(Para recomeçar do zero, rode o `schema.sql` e o `seed.sql` novamente.)*

Pelo **psql** (SQL Shell, no Windows, usando `/` nas barras do caminho):

```sql
\c delivery
\i 'D:/projetos/delivery-baiano-e9/db/schema.sql'
\i 'D:/projetos/delivery-baiano-e9/db/seed.sql'
```

## Testes manuais (Aula 14)

| # | O que fiz | Esperado | Deu certo? |
|---|---|---|---|
| 1 | Apaguei a pasta `data` e rodei `node src/listar-pedidos.js` | `0 pedido(s) no arquivo` | Sim |
| 2 | `node src/salvar-pedido.js` | `Pedido 1 gravado: 3 pratos, R$ 114,00` | Sim |
| 3 | `node src/salvar-pedido.js` de novo | `Pedido 2 gravado` | Sim |
| 4 | Fechei o terminal, abri outro e rodei `node src/listar-pedidos.js` | `2 pedido(s) no arquivo`, #1 e #2 | Sim |
| 5 | Busquei o pedido 99 | `O pedido 99 não existe` | Sim |

## Bibliotecas

| Biblioteca | Versão | Para quê | Licença |
|---|---|---|---|
| express | 5.3.0 | o servidor HTTP e as rotas | MIT |
| pg | 8.23.1 | a conexão com o PostgreSQL | MIT |
| bcryptjs | 3.0.3 | o hash da senha | BSD-3-Clause |
| jsonwebtoken | 9.0.3 | o token do login | MIT |
| dayjs | 1.11.23 | data e hora do pedido em português | MIT |

**Auditoria (`npm audit`):** rodado em 18/12/2026 — `found 0 vulnerabilities`.

## Situação

| Sprint | Nome | Status | Scrum Master |
|---|---|---|---|
| 1 | Cardápio no ar | Concluída em 04/11/2026 | Eros Tepes |
| 2 | Lógica e Integração | Concluída em 09/12/2026 | Ananda de Araújo |
| 3 | Banco de dados e Segurança | Concluída em 04/12/2026 | Rafaela Brito |
| 4 | Testes, Servidor e Entrega Final | Concluída em 11/12/2026 | Eros Tepes |

## Como contribuir

1. Atualize a `main`: `git switch main` e `git pull`.
2. Crie uma branch: `git switch -c feat/nome-curto` (ou `fix/nome-curto`).
3. Faça commits no formato `tipo: descrição` (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`).
4. Envie a branch: `git push -u origin feat/nome-curto`.
5. Abra um pull request e peça a revisão de um colega.
6. Depois da aprovação, faça o merge e apague a branch.

## Integrantes

| Nome | Usuário no GitHub |
|---|---|
| Ananda de Araújo Trindade | [@ananda-art](https://github.com/ananda-art) |
| Eros Tepes Santana | [@Tepes69](https://github.com/Tepes69) |
| Rafaela dos Santos Brito | [@rafaeladsbrito15-pixel](https://github.com/rafaeladsbrito15-pixel) |
