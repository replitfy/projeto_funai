# Ata de alinhamento: Funai (CMR) e N2Code / CAPPEI

Ligada a: [[Funai (CMR)]] · [[N2Code]] · [[_Índice de Clientes]]

**Data:** 27/10/2026, das 16h09 às 17h11 · **Formato:** conversa por WhatsApp (alinhamento preliminar) · **Elaborada por:** Roberto Oliveira (CAPPEI, em parceria com a N2Code)

## Participantes

- José, Funai (contato da demanda)
- Roberto Oliveira, CAPPEI / N2Code
- Gustavo Pires, N2Code (reunião marcada para 28/10/2026, a reagendar)
- Convidada para a próxima reunião: Thais Gonçalves, coordenadora-geral de inteligência da Funai

## Objetivo

Alinhar a demanda de consultoria sobre o Centro de Monitoramento Remoto (CMR) da Funai, da infraestrutura e das aplicações ao compliance no armazenamento e no fluxo das informações.

## Contexto apresentado pela Funai

- O CMR surgiu como parte da compensação ambiental do componente indígena no licenciamento da usina hidrelétrica de Belo Monte. O contrato está sob gestão da Norte Energia e é prestado em função da Funai.
- Uma empresa terceirizada faz a gestão do CMR e, por consequência, da infraestrutura dedicada a ele.
- Essa infraestrutura é um rack separado do ambiente institucional. A ligação se dá por um switch para os serviços web do CMR, e o login usa o LDAP do Microsoft AD do ambiente institucional.
- Objetivo de longo prazo: integrar totalmente os ambientes, para aplicar as políticas de segurança de forma uniforme.

## Fluxo de informação descrito (resumo)

1. A Funai obtém imagens do Landsat-8 pelo USGS.
2. O processamento digital das imagens é feito pela empresa terceirizada. Ainda é preciso esclarecer para onde os dados vão (nuvem, existência de DLP etc.).
3. Os analistas marcam polígonos por análise visual, conforme a chave da metodologia institucional da Funai.
4. Os polígonos são salvos em bancos PostGIS. A Funai quer saber se há garantia de que um analista não vê nem altera os polígonos de outro.
5. Depois da consolidação, os dados seguem para um GeoServer, que embasa o CMR.
6. Quando há alertas, eles são enviados por e-mail.

## Demandas prioritárias da Funai

1. Inventariar as ferramentas existentes e o papel de cada uma nos fluxos de informação do CMR.
2. Realizar o compliance desse fluxo, do processamento das imagens de satélite à produção e à disseminação dos alertas.
3. Analisar o gap entre a situação atual e a integração desejada.

**Posição da N2Code / CAPPEI:** atua nos três pontos, como um levantamento de processos (tipo BPMN) com foco tecnológico, com experiência em trabalhos semelhantes em empresas de serviço, indústria e órgãos públicos. O processamento de imagens de satélite está fora da especialidade da equipe e fica a cargo da empresa que opera o CMR. A parte de infraestrutura exige presença em Brasília; o restante pode ser feito com acessos remotos.

## Contratação (informado pela Funai)

- A Funai está em Brasília. A N2Code está em São Paulo e São Carlos.
- A contratação se dá pelo PGSTI (Programa de Gestão Sustentável de Terras Indígenas), parceria da Funai com o KfW, banco de fomento alemão. A Funai apresenta a demanda; quem executa a contratação é o IEB. Não há licitação.
- Cadastro e certidões: a Funai vai confirmar. A expectativa é que não sejam exigidos, por ser uma contratação entre entes privados.
- Custos de viagem e estadia: em geral, as consultorias contratadas por parcerias internacionais preveem esses custos. Forma de pagamento e eventual sinal de 50% ficam a confirmar.
- Certificações (ISO ou outra) no CMR: não há.
- O projeto tem orçamento único e a Funai precisa fechar a contratação até março.
- Modelo de proposta: a Funai vai verificar se há informações obrigatórias.

## Dimensionamento preliminar

- A N2Code sugere uma proposta por horas, porque o tamanho do trabalho ainda não é conhecido (acessos, pessoas a ouvir, volume de ferramentas).
- Referência apresentada: 400 horas, com 2 consultores em tempo integral e 1 analista, cerca de um mês de levantamento. A composição pode variar conforme o orçamento disponível (equipes por perfil de senioridade).
- A Funai considerou razoável, mas ainda não consegue quantificar. Como referência de preços, citou as atas de registro de preço da Secretaria de Governo Digital e a portaria que define cada posto de trabalho e um fator multiplicador do custo.
- O orçamento disponível foi consultado com a chefia da Funai e aguarda resposta.

## Encaminhamentos

| # | Ação | Responsável | Prazo |
|---|---|---|---|
| 1 | Remarcar a reunião de 28/10 para quinta (29/10) ou sexta (30/10) e enviar novo convite, incluindo Thais Gonçalves | Roberto / Gustavo | 28/10/2026 |
| 2 | Confirmar se a contratação exige cadastro e certidões, e se a proposta tem informações obrigatórias | José (Funai) | 03/11/2026 |
| 3 | Informar o orçamento disponível, depois da resposta da chefia | José (Funai) | 03/11/2026 |
| 4 | Confirmar forma de pagamento, sinal de 50% e a previsão de viagem e estadia | José (Funai) / Roberto | 03/11/2026 |
| 5 | Convidar a empresa que opera o CMR para a reunião e explicar o fluxo, o ambiente de processamento e os acessos | José (Funai) | 03/11/2026 |
| 6 | Montar o escopo nas três frentes (inventário, compliance do fluxo, análise de gap) e a proposta por horas | Roberto / Gustavo | 03/11/2026 |
| 7 | Planejar a visita presencial a Brasília para a parte de infraestrutura | Roberto | 03/11/2026 |

## Próxima reunião

Quinta (29/10) ou sexta (30/10), com Gustavo Pires, Roberto Oliveira, José, Thais Gonçalves e a empresa que opera o CMR. Data e horário a confirmar.

*Prazos dos encaminhamentos são propostos e podem ser ajustados entre as partes. Os itens sobre contratação foram informados verbalmente pela Funai e serão confirmados por escrito.*

## Notas relacionadas

- [[Funai (CMR)]]
- [[N2Code]]
- [[_Índice de Clientes]]
