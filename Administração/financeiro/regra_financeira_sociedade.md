# Regra financeira da sociedade — Projeto Funai

Ligada a: [[../README|Administração do Projeto]] · [[../../CEREBRO|Cérebro do Projeto Funai]]

**Registro criado em:** 09/12/2026  
**Aplicação:** valores recebidos da consultoria e das despesas faturadas no âmbito do projeto Funai, parcela por parcela.

## 1. Regra acordada

Sobre o **valor bruto de cada parcela recebida**, aplicar nesta ordem:

| Etapa | Destinação | Percentual do bruto | Responsável ou destino |
| --- | --- | ---: | --- |
| 1 | Provisão para tributos | **10%** | Manter em **conta separada**, destinada ao pagamento das obrigações fiscais. |
| 2 | Uso de inteligência artificial | **5%** | **Roberto Oliveira**, para gastos com tokens e ferramentas de IA. |
| 3 | Distribuição do valor restante | **85%** | Dividir igualmente entre CAPPEI e N2Code. |
| 3A | Participação da CAPPEI | **42,5% do bruto** | Metade do valor líquido após as provisões. |
| 3B | Participação da N2Code | **42,5% do bruto** | Metade do valor líquido após as provisões. |

> A taxa de 10% é uma **provisão financeira definida para este controle**, e não uma declaração de que a carga tributária efetiva será exatamente essa. A apuração dos tributos deve ser confirmada com a contabilidade.

## 2. Fórmulas por parcela

```text
Provisão para tributos = valor bruto × 10%
Reserva de IA para Roberto = valor bruto × 5%
Líquido para divisão = valor bruto − tributos − reserva de IA
CAPPEI = líquido para divisão ÷ 2
N2Code = líquido para divisão ÷ 2
```

De forma equivalente:

```text
Tributos = bruto × 0,10
IA = bruto × 0,05
CAPPEI = bruto × 0,425
N2Code = bruto × 0,425
```

## 3. Exemplo simples — parcela de R$ 1.000,00

| Destinação | Cálculo | Valor |
| --- | --- | ---: |
| Provisão para tributos | R$ 1.000 × 10% | R$ 100,00 |
| Reserva de IA para Roberto | R$ 1.000 × 5% | R$ 50,00 |
| Líquido para divisão | R$ 1.000 − R$ 100 − R$ 50 | R$ 850,00 |
| CAPPEI | R$ 850 ÷ 2 | R$ 425,00 |
| N2Code | R$ 850 ÷ 2 | R$ 425,00 |

## 4. Referência para o valor total atual do projeto

Considerando o valor atualmente estimado de **R$ 85.955,00**, composto por **R$ 66.500,00 de consultoria** e **R$ 19.455,00 de viagens com bagagem despachada**:

| Destinação | Percentual | Valor |
| --- | ---: | ---: |
| **Valor bruto** | 100% | **R$ 85.955,00** |
| Provisão para tributos em conta separada | 10% | **R$ 8.595,50** |
| Reserva de IA para Roberto | 5% | **R$ 4.297,75** |
| Líquido para dividir | 85% | **R$ 73.061,75** |
| Participação da CAPPEI antes do arredondamento | 42,5% | **R$ 36.530,875** |
| Participação da N2Code antes do arredondamento | 42,5% | **R$ 36.530,875** |

**Arredondamento:** a divisão exata do total gera meio centavo para cada parte. Em cada recebimento real, valores serão registrados em reais e centavos; uma parte poderá receber um centavo a mais e a outra um centavo a menos, com compensação na parcela seguinte ou na conciliação final. O controle nunca deve perder essa diferença de arredondamento.

A distribuição definitiva será calculada **por parcela efetivamente recebida**, e não apenas sobre o total estimado do projeto.

## 5. Controle por parcela

Usar [controle_de_parcelas.csv](controle_de_parcelas.csv) para registrar:

- Produto ou entrega relacionada à parcela;
- Previsão e data de homologação;
- Data efetiva do recebimento;
- Valor bruto;
- Provisões de 10% e 5%;
- Líquido e participação de cada parte;
- Ajuste de arredondamento;
- Fatura, nota fiscal e comprovantes;
- Status e observações.

## 6. Comprovação e segregação

- **Tributos:** manter o valor separado até a apuração e o pagamento, com identificação da conta no controle interno, sem publicar dados bancários.
- **IA:** Roberto deve controlar os gastos de tokens e guardar recibos, faturas ou relatórios de consumo, mantendo saldo e finalidade identificáveis.
- **CAPPEI e N2Code:** registrar datas, valores e comprovantes das transferências.
- **Documentos:** vincular cada recebimento à respectiva entrega, homologação, fatura e nota fiscal.

## 7. Situação das parcelas comerciais

- Existe previsão de **20% na entrega do plano de trabalho**, após validação e homologação.
- As demais parcelas e seus valores ainda precisam ser definidos no orçamento e no Termo de Referência finais.
- A planilha deve ser preenchida somente com os valores homologados e efetivamente recebidos, mantendo separadas previsão e realização.

## Notas relacionadas

- [[../README|Administração do Projeto]]
- [[../../CEREBRO|Cérebro do Projeto Funai]]
- [Controle de parcelas](controle_de_parcelas.csv)
