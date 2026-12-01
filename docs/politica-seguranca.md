# Política de segurança do Delivery

Equipe e9 — versão de 01/12/2026

## 1. Objetivo
- Aqui ficam as regras básicas de segurança do nosso Delivery para ninguém vacilar no código nem na operação.
- Essas regras valem pra todo mundo da equipe e pra Dona Jú.

## 2. Perfis e permissões
- Temos quatro perfis: **Visitante** (quem ainda não entrou), **Cliente**, **Cozinha** e **Admin (Dona Jú)**.
- Quem faz cadastro pelo site já entra como `cliente`. Conta de `cozinha` ou `admin` só entra com permissão do `admin`.
- Se tentar acessar rota protegida sem login, a API responde **401**; se estiver logado mas o perfil não puder usar aquela rota, responde **403**.
- A tabela completa por rota tá em [matriz-permissoes.md](matriz-permissoes.md).

## 3. Senhas
- A senha precisa ter pelo menos 8 caracteres.
- Senha nunca vai salva em texto puro no banco: vai só o hash em `senha_hash`.
- Ninguém da equipe vê senha de usuário. Se esquecer, o caminho é redefinir, não consultar senha antiga.

## 4. Segredos
- Senha do banco e outras chaves ficam só no `.env`, que continua no `.gitignore` (como a gente já faz desde a Aula 3).
- No `.env.example` só entram os nomes das variáveis, nunca senha ou chave real.
- Antes de fazer commit, sempre olhamos o `git status` pra ter certeza de que não tá indo arquivo de segredo junto.
- Usou PC compartilhado da sala? Apaga a credencial do Git (`cmdkey /delete:git:https://github.com`), tira nome/e-mail global e sai do GitHub no navegador.

## 5. Dados dos clientes
- Telefone e endereço do cliente só aparecem pra `cozinha` e `admin` (Dona Jú) pra fazer e entregar o pedido.
- Nada de mandar print da fila com telefone ou endereço de cliente em grupo de WhatsApp.

## 6. Cópias de segurança
- O banco precisa ter backup pelo menos uma vez por dia.
- Backup nunca vai pro repositório do GitHub, fica só em espaço restrito da equipe e da administração.

## 7. Se algo der errado
- Se suspeitar que vazou senha de conta ou do banco, troca na hora e avisa a Dona Jú no mesmo dia.
- Se alguma chave ou senha for parar num commit sem querer, revoga e gera outra imediatamente (só apagar do histórico não basta).
- Se o site cair em horário de movimento, a equipe olha o erro de imediato e sobe a versão estável de volta o mais rápido possível.

## 8. Quem revisa e quando
- O Scrum Master: (Rafaela Brito), revisa este documento no fim de cada sprint.
- Criou rota nova ou mexeu nos perfis? Atualiza aqui e na matriz de permissões antes de fazer o merge.
