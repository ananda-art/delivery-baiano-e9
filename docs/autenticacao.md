# Autenticação no Delivery

## 1. Qual a diferença entre hash e criptografia?
- Basicamente, hash é uma transformação que não pode ser revertida, já a criptografia pode ser desfeita usando uma chave.

## 2. Por que a senha não fica guardada como texto, nem criptografada?
- Porque se alguém acessar os dados, poderá descobrir as senhas. Por isso guardamos somente o hash.

## 3. O que o salt resolve?
- O salt impede que senhas iguais gerem hashes iguais, aumentando a segurança.

## 4. O que vai e o que nunca vai dentro do token?
- Vai o ID e o perfil do usuário. Nunca vão senha, telefone, endereço ou dados pessoais.

## 5. Por que o login não diz se você errou o e-mail ou a senha?
- Para não revelar se determinado e-mail ou senha está cadastrado, aumentando a segurança das contas dos usuários.
