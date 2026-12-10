# Administração — Projeto Funai

Ligada a: [[../CEREBRO|Cérebro do Projeto Funai]]

> [!warning] Uso interno e repositório público
> Esta área pode conter contratos, dados fiscais, comprovantes e informações financeiras confidenciais. Desde 10/12/2026 ela está versionada no repositório **público** `replitfy/projeto_funai`, por decisão expressa do Roberto. Antes de adicionar qualquer contrato, nota fiscal, comprovante ou dado bancário, conferir o conteúdo e confirmar que pode ficar visível publicamente.

## Estrutura

| Pasta | Finalidade |
| --- | --- |
| `contratos/` | Contratos, aditivos, termos de referência, propostas aceitas, ordens de serviço e documentos de formalização. |
| `notas_fiscais/` | Notas fiscais emitidas e recebidas, recibos e comprovantes fiscais relacionados. |
| `faturas/` | Faturas, cobranças, instruções de pagamento e documentos de cobrança por produto ou parcela. |
| `financeiro/` | Regras da sociedade, controle de parcelas, homologações, recebimentos, provisões e comprovantes de distribuição. |

## Regra financeira resumida

Sobre o **valor bruto de cada parcela recebida**:

1. **10% para provisão de tributos**, mantidos em conta separada;
2. **5% para Roberto Oliveira**, destinados exclusivamente a gastos com tokens e uso de IA;
3. **85% restantes divididos igualmente** entre CAPPEI e N2Code;
4. Assim, **CAPPEI recebe 42,5% do bruto** e **N2Code recebe 42,5% do bruto**.

Detalhes e exemplo completo: [[financeiro/regra_financeira_sociedade|Regra financeira da sociedade]].

Controle operacional: [controle_de_parcelas.csv](financeiro/controle_de_parcelas.csv).

## Rotina administrativa por parcela

1. Registrar o produto/entrega e a homologação no controle financeiro.
2. Guardar fatura e nota fiscal nas pastas correspondentes.
3. Registrar a data e o valor bruto efetivamente recebido.
4. Separar 10% para tributos e 5% para os gastos de IA.
5. Dividir o líquido restante igualmente entre CAPPEI e N2Code.
6. Guardar os comprovantes das transferências e dos gastos de IA.
7. Conferir a soma e resolver eventuais diferenças de arredondamento na conciliação.

## Convenção sugerida para nomes de arquivos

`AAAA-MM-DD_tipo_entidade_produto-ou-parcela_versao.ext`

Exemplo: `2026-12-09_fatura_n2code_plano-de-trabalho_v1.pdf`.

Não incluir CPF, RG, dados bancários ou outras informações sensíveis no nome dos arquivos.

## Notas relacionadas

- [[../CEREBRO|Cérebro do Projeto Funai]]
- [[financeiro/regra_financeira_sociedade|Regra financeira da sociedade]]
