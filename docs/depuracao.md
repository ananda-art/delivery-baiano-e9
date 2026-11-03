
# Depuração do bugs.js

Equipe: E9
Data: 27/10/2026
Quem digitou: (Rafaela Brito)
Quem registrou: (Ananda de Araújo)
Quem revisou o pull request: (Eros Tepes)

## O pedido do bugs.js

2 acarajés de R$ 12,00, 1 cocada de R$ 6,00, bairro Barra (taxa de exemplo R$ 6,00), cupom PRIMEIRA10.

## Esperado x o que o programa mostrou

| Valor | Esperado (conta na mão) | O programa mostrou |
|---|---|---|
| Itens | R$ 30,00 | R$ 30,00 |
| Desconto | R$ 3,00 | R$ 3,01 |
| Taxa | R$ 6,00 | R$ 3,01 |
| Total | R$ 33,00 | R$ 27,05 |
| Aceito ou recusado | Aceito | Recusado |

## Hipóteses, testes e resultados

Uma linha por hipótese, na ordem em que a equipe testou. Hipótese descartada também entra.

| # | Observação | Hipótese | Teste | Resultado | Linha e correção |
|---|---|---|---|---|---|
| 1 |A taxa apareceu como R$ 0,06|O valor da taxa do bairro "barra" foi informado incorretamente, é provável que não colocaram em centavos|Conferir a taxaEntrega do bairro da Barra|Confirmada|Linha 35: trocar 6 por 600|
| 2 |O desconto apareceu como R$ 3,01|O cálculo pode estar incluindo a taxa de entrega no desconto|Conferir a fórmula do desconto|Confirmada|Linha 45: utilizar somente subtotal|
| 3 |O pedido de R$ 30,00 foi recusado|A condição do pedido mínimo não aceita igualdade|Conferir se o PEDIDO_MINIMO não está aceitando igualdade |Confirmada|Linha 53: trocar > por >=||

Como preencher, com um exemplo que **não** é do bugs.js:

| # | Observação | Hipótese | Teste | Resultado | Linha e correção |
|---|---|---|---|---|---|
| 1 | o total deu 2400500 | a taxa chegou como texto e foi colada no número | breakpoint na soma; Variáveis mostrou `"500"` com aspas | confirmada | linha 10: `"500"` virou `500` |

## Saída final, depois das correções

```
Itens:    R$ 30,00
Desconto: R$ 3,00
Taxa:     R$ 6,00
Total:    R$ 33,00
Pedido aceito

```

## O que a equipe aprendeu

A equipe aprendeu que um programa pode executar normalmente e ainda apresentar erros nos cálculos. 

<!--
Como escrever tabela em Markdown:
- a primeira linha tem os títulos das colunas, separados por |
- a segunda linha tem um --- para cada coluna
- cada linha seguinte é uma linha da tabela
- deixe uma linha em branco antes e depois da tabela
Este bloco é um comentário: não aparece no GitHub. Pode apagar.
-->