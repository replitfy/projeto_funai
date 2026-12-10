# Pesquisa normativa, riscos e modelos: artefatos da integração do CMR (dez/2026)

Ligada a: [[Funai (CMR)]] · [[N2Code]] · [[2026-12-07_proposta-n2code-artefatos-integracao-cmr_v2]]

> Pesquisa feita em 07/12/2026 para a proposta v2. **Não é parecer jurídico.** Os itens marcados como "não verificado" foram citados pelo José no e-mail e não foram conferidos no texto oficial. Antes de usar qualquer artigo numa proposta ou num contrato, conferir no Diário Oficial ou no Planalto, e pedir a revisão do Manuel.

## 1. Normas citadas pelo José e situação da verificação

| Norma | Tema | Situação da verificação | Fonte |
|---|---|---|---|
| Lei 14.133/2021 | Licitações e contratos; ETP (art. 18), TR (art. 6º, XXIII), gerenciamento de riscos (art. 18, X) | Texto integral **não lido**: a consulta automática ao acervo falhou. Conferir no texto oficial. | [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm) |
| IN SEGES/ME 58/2022 | Ferramenta de planejamento | Não verificado | Não localizado nesta pesquisa |
| IN SGD/ME 94/2022 | Contratações de TIC (planejamento, seleção e gestão) | Confirmado que existe e que trata das três fases e da gestão de riscos em paralelo; artigos citados pelo José não conferidos | [Processo de contratação de TIC regido pela Lei 14.133](https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021) · [Workshop IN 94/2022](https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/workshop_in_94_2022.pdf) |
| IN SEGES/ME 81/2022 | Não verificado | Não verificado | Não localizado |
| Portaria SGD/MGI 5.950/2023 | Computação em nuvem | Não verificado | Não localizado |
| Portaria SGD/MGI 1.070/2023 | Modelo de contratação de operação de infraestrutura e atendimento a usuários | Confirmado como base do modelo, citado pela Portaria 5.921/2026 | [Cópia Fiocruz](https://cogead.fiocruz.br/files/2023_06_06_PORTARIA_SGD_MGI_1070.pdf) |
| **Portaria SGD/MGI 5.921/2026** | Altera o modelo da Portaria 1.070/2023; **exige autorização expressa para uso de IA na execução** | Confirmado por fontes secundárias. Vigência de 01/09/2026. Data de publicação divergente (22/07 ou 24/07): conferir no DOU. | [Justen, Informativo 235](https://justen.com.br/artigo_pdf/inteligencia-artificial-em-contratos-com-a-administracao-publica-federal-exigencias-da-portaria-sgd-mgi-no-5-921-2026/) · [Convergência Digital](https://convergenciadigital.com.br/governo/terceirizadas-de-ti-do-governo-estao-impedidas-de-usar-ia-por-decisao-propria/) |
| IN SGD/MGI 86/2025 | Análise de alçadas nas contratações de TIC | Confirmado que existe e inclui contratações centralizadas na análise. Não há vínculo direto com a 5.921 nas fontes. | [Análise de alçadas](https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/orientacoes-e-apoio-especializado/informacoes-e-orientacoes-sobre-analise-de-alcadas) |
| IN SGD/MGI 6/2023 | Análise de alçadas (citada na página da IN 94) | Citada pela fonte oficial; não lida | Mesma página acima |
| IN GSI/PR 1/2020 e IN GSI/PR 5/2021 | Segurança da informação e nuvem | Não verificado | Não localizado |
| Decreto 9.637/2018 | Política Nacional de Segurança da Informação | Não verificado | Não localizado |
| Lei 13.709/2018 (LGPD) | Dados pessoais | Conhecida; conferir o texto em [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) | |

## 2. Riscos e pontos de atenção

1. **Conflito de interesse (alto).** A Lei 14.133/2021, art. 14, I e II, impede que o autor do anteprojeto, do projeto básico ou do projeto executivo participe da licitação relacionada, inclusive pela empresa da qual seja dirigente, sócio ou acionista relevante. A fonte consultada foi uma análise do TCU ([TCU, impedimentos](https://licitacoesecontratos.tcu.gov.br/4-5-2-1-impedimentos-de-participar-da-licitacao)), e o texto do art. 14 precisa ser conferido. **Decisão a tomar antes de assinar:** se a N2Code quer participar da licitação da integração, não deveria elaborar o ETP e o TR, ou precisa de parecer favorável. Pedir ao Manuel.

2. **Governança de IA (alto).** A Portaria 5.921/2026 exige autorização expressa para o uso de IA na execução de contratos do modelo de operação de infraestrutura, com a autorização prevista no TR ou em política de governança. O TR precisa tratar disso (A3 da proposta v2).

3. **Versão das normas (médio).** Parte das normas citadas pelo José tem atualizações recentes (IN 86/2025, Portaria 5.921/2026). Usar sempre a versão vigente no momento da entrega.

4. **Compatibilidade com o escopo da v1 (médio).** O José fala em "desdobramento ou adequação" das entregas existentes, mas a v1 previa 5 frentes e o TR da reunião de 05/11 previa 4 produtos. Antes de fechar a v2, confirmar com a minuta do TR.

5. **Migração física do rack (médio).** O MGR precisa cobrir indisponibilidade, perda de dados, incompatibilidade de versões, energia, refrigeração e atrasos de transição, como pede o e-mail. O plano de cutover (A5) é o item de maior risco técnico e não estava na v1.

6. **Prazo da Funai (médio).** Na reunião de 05/11 foi citado o prazo de março para fechar a contratação. Com 3 semanas de trabalho mais a revisão da Funai, o cronograma precisa começar logo.

7. **Revisão jurídica (médio).** Os termos de A7 e o TR precisam de revisão de advogado. Não há advogado na equipe. Custo fora da proposta.

## 3. Modelos de artefatos (com links)

| Artefato | Modelo ou referência | Link |
|---|---|---|
| ETP (e ETP Digital) | Modelo e orientação da SGD/MGI, na página de contratações de TIC | [gov.br/governodigital, contratações de TIC](https://www.gov.br/governodigital/pt-br/contratacoes-de-tic) |
| MGR | Modelo de mapa de gerenciamento de riscos, listado na página de TIC (ver item acima); também a IN 01/2019 | [Mapa de gerenciamento de riscos (IN 01/2019, SEI)](https://www.gov.br/economia/pt-br/assuntos/noticias/2022/junho/arquivo/sei_me-25193670-mapa-de-gerenciamento-de-riscos-in-01_2019.pdf) |
| TR de serviços de TIC | Modelos de termo de referência da AGU, versões de 2022 e 2023; conferir a vigente | [Compras.gov.br, modelos de licitações e contratos](https://www.gov.br/compras/pt-br/nllc/modelos-de-licitacoes-e-contratos) |
| TR e instrumento de padronização de TIC | Instrumento de padronização de contratações de TIC (AGU/CGU) | [Instrumento de padronização, AGU](https://www.gov.br/agu/pt-br/composicao/cgu/cgu/modelos/licitacoesecontratos/instrumento-de-padronizacao-dos-procedimentos-de-contratacao-de-solucoes-de-tecnologia-da-informacao-e-comunicacao) |
| Modelo de operação de infraestrutura (Portaria 1.070/2023, alterada pela 5.921/2026) | Nota técnica do modelo, em anexo na página da SGD (localizada na pesquisa; a página principal não foi aberta) | [Nota técnica SEI 60048248](https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contracao-de-servicos-de-operacao-de-infraestrutura-e-de-atendimento-a-usuarios-de-tic/anexos/sei_60048248_nota_tecnica_15961.pdf) |
| Matriz RACI, plano de cutover, minutas de sigilo | Não há modelo oficial localizado. Usar como base a estrutura da IN 94 e o TR. | — |

Observação: os modelos de ETP, MGR e TR da Fiocruz e do IFAC que apareceram na pesquisa são cópias de terceiros e foram usados só como referência. Não usar sem conferir com a versão da SGD/MGI.

## 4. Pendências para fechar a pesquisa

- Ler o art. 9º, 14, 18 e 38 da Lei 14.133 e da IN 94/2022 no texto oficial (a consulta automática falhou).
- Confirmar a data de publicação da Portaria 5.921/2026 no DOU.
- Confirmar com o Manuel se a N2Code pode elaborar o ETP e o TR, dado o art. 14.
- Pedir ao José a minuta do TR (4 produtos) e a lista de certidões, para cruzar com a v2.

## Notas relacionadas

- [[Funai (CMR)]]
- [[N2Code]]
- [[2026-12-07_proposta-n2code-artefatos-integracao-cmr_v2]]
- [[2026-11-16_proposta-n2code-cmr-funai_v1]]
- [[_Índice de Clientes]]
