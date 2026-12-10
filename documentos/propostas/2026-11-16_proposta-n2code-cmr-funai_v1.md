# Proposta comercial N2Code: diagnóstico do CMR da Funai (nov/2026)

Ligada a: [[Funai (CMR)]] · [[N2Code]]

> Resumo da proposta em PDF `2026-11-16_proposta-n2code-cmr-funai_v1.pdf` (nesta pasta). Registrado em 16/11/2026. Não há registro de envio ao cliente.

## Identificação
- **Título:** Diagnóstico de Infraestrutura, Processos (BPMN), Arquitetura e Compliance do Centro de Monitoramento Remoto da Funai.
- **Proponente:** N2Code (São Carlos / São Paulo, SP).
- **Demandante e beneficiária:** Funai, CMR.
- **Executora e contratante:** IEB (Instituto Internacional de Educação do Brasil), parceria PGSTI / KfW.

## Números
- **Investimento:** R$ 48.500,00, preço fechado por entregas técnicas.
- **Prazo:** 5 semanas (25 dias úteis), equipe de 2 consultores sêniores e 1 analista.
- **Pagamento:** 20% na entrega do planejamento. As demais parcelas não estão descritas no PDF.
- **Viagem:** 1 semana presencial em Brasília para os 3 profissionais. Passagens (a partir de São Paulo / São Carlos), hospedagem e alimentação são custeadas pela contratante e não estão no valor.

## Escopo: 5 frentes e entregáveis
| # | Frente | Entregáveis |
|---|---|---|
| 01 | Imersão presencial e levantamento de campo (Discovery) | Atas de oitivas técnicas; matriz de stakeholders e custódia de dados; relatório de inspeção de infraestrutura física e lógica |
| 02 | Inventário tecnológico e catálogo de ativos | Catálogo técnico de ferramentas e aplicações; matriz de dependências e fluxo de credenciais |
| 03 | Modelagem de processos (BPMN 2.0) das 6 macroetapas: obtenção, processamento, marcação visual, armazenamento PostGIS, disponibilização GeoServer, alertas | Caderno de processos As-Is; descritivo operacional por etapa e papel |
| 04 | Arquitetura As-Is e To-Be | Blueprint atual; blueprint alvo integrada |
| 05 | Parecer de compliance, riscos e matriz de gaps (isolamento de polígonos no PostGIS, processamento em nuvem e DLP, exposição do GeoServer, roadmap de transição) | Parecer de conformidade e segurança; matriz de gaps e riscos; plano de ação de curto, médio e longo prazo |

**Fora do escopo:** processamento das imagens de satélite e operação ou manutenção da infraestrutura do CMR, que ficam com a empresa terceirizada.

## Cronograma
| Semana | Formato | Atividades |
|---|---|---|
| 1 | Presencial, Brasília | Kick-off com a coordenação do CMR; inspeção do rack, switches e LDAP/AD; oitivas com analistas de geoprocessamento; coleta de evidências de PostGIS e GeoServer |
| 2 | Remoto | Inventário, licenças e custódia; fluxo de dados da etapa 1 à 6; BPMN preliminar |
| 3 | Remoto | Validação dos fluxos BPMN; arquitetura As-Is; análise de permissões no PostGIS e tráfego externo (DLP, nuvem) |
| 4 | Remoto | Arquitetura To-Be; cruzamento As-Is x To-Be e matriz de gaps; parecer preliminar |
| 5 | Remoto | Parecer final, riscos e recomendações; roadmap de transição; apresentação executiva e encerramento |

**Metodologia:** BPMN 2.0, C4 Model e TOGAF, ISO/IEC 27001 e 27002 (controle de acesso por papéis e RLS no PostgreSQL/PostGIS, criptografia em trânsito, logs e DLP).

## Pontos de atenção
- **Parcelas de pagamento:** o PDF só fixa 20% na entrega do planejamento. Falta dizer como os outros 80% se distribuem entre as entregas, o que a reunião de 05/11 pediu (pagamento atrelado a entregas).
- **4 produtos ou 5 frentes:** a reunião de 05/11 combinou 4 produtos no termo de referência; a proposta tem 5 frentes. Alinhar a correspondência com a minuta do TR do José.
- **Margem de 30%:** combinada na reunião para atrasos de acesso. O cronograma não mostra essa folga.
- **Validade da proposta:** o PDF não traz prazo de validade nem dados para faturamento.

## Notas relacionadas
- [[Funai (CMR)]]
- [[N2Code]]
- [[_Índice de Clientes]]
