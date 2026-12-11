# Changelog

O que entrou em cada versão do Delivery da E9, a mais nova em cima.
As seções seguem o padrão Keep a Changelog: Adicionado, Alterado, Corrigido e Removido. Só entram as que tiverem alguma coisa.

## v1.1.0 - 11/12/2026

### Adicionado
- Pedidos gravados no Supabase: o `pedidoPgRepository.js` no lugar do arquivo, nos services de pedidos, relatório e conta (#112)
- `npm test` com `node:test`: as regras do pedido e as respostas da API (#111, #114, #116)
- `GET /saude`: a versão no ar e se o banco responde, a primeira conferência do teste de fumaça (#114, #116)
- `npm run backup` e `npm run restaurar`: cópia do banco e teste de restauração (#118)
- O resultado do plano de validação no `docs/plano-validacao.md` (#113)

### Alterado
- `backups/` fora do Git e da imagem do Docker, porque o arquivo tem dados pessoais (#118)

### Corrigido
- `DELETE /auth/conta` respondia 404: faltava a rota no `src/rotas/auth.js` (#115)
- A chave do certificado do HTTPS (`nginx/certs/`) fora do Git (#117)

## v1.0.0 - 10/12/2026
- Publicação com Docker: a API e o Nginx com HTTPS (#109)
- Auditoria de acessos em `data/auditoria.log` (#110)
- Consentimento no cadastro e aviso de privacidade (#106)
- Usuários no Supabase (#104)

## Sprint 3 - Banco de dados e Segurança
- Login com senha protegida (bcrypt) e token, perfis cliente, cozinha e admin, pedidos com dono e LGPD

## Sprint 2 - Lógica e Integração
- O pedido com as regras da Dona Jú, o cardápio em CSV e a API com Express em camadas

## Sprint 1 - Cardápio no ar
- O cardápio e a página do pedido em HTML
