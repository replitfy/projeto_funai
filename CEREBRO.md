# Cérebro do Projeto Funai

Ligada a: [[README]]

> [!warning] Documento interno
> Contém informações comerciais, operacionais, contatos e detalhes de infraestrutura. O repositório é público; não publicar este conteúdo sem autorização e revisão de confidencialidade.

**Última consolidação:** 18/12/2026  
**Situação geral:** contratação em pré-contratação. Em 18/12, José informou que ainda não havia retorno das chefias sobre o TdR; nada mais é exigido da N2Code/CAPPEI neste momento. O próximo movimento interno previsto é a diretoria instar o IEB a buscar fornecedores que atendam à demanda do documento. Não há confirmação de contrato, execução ou pagamento de sinal ainda em 2026.  
**Referência normativa:** [[normativos/INDICE|Índice de leis, normas e referências]].

## Fontes e limites desta consolidação

Foram analisados todos os arquivos atualmente disponíveis na pasta do projeto: conversa de WhatsApp, e-mail de 04/12, proposta inicial, proposta de 07/12, anotações e transcrição da reunião de 08/12, três imagens, planejamento de viagens e README. Também foram pesquisadas e baixadas as normas indicadas no e-mail e na reunião.

**Limites:**

- O ZIP do WhatsApp não contém o conteúdo dos áudios e anexos.
- A transcrição da reunião foi gerada por computador e pode conter erros; nomes, valores e decisões foram cruzados com os demais documentos quando possível.
- A proposta de 07/12 é anterior à reunião de 08/12. Quando há divergência, a decisão mais recente da reunião prevalece como entendimento atual, mas ainda precisa ser incorporada ao plano de trabalho, ao TR e ao orçamento final.
- O planejamento de viagens contém cotações e datas de referência, não reservas nem aprovações.
- A situação normativa foi pesquisada em 09/12/2026 e deverá ser revalidada em cada entrega.

## ESCOPO

> **Área de atualização contínua:** sempre que um novo documento for lido, revisar o escopo geral e o escopo detalhado, registrando o que foi acrescentado, corrigido ou validado. Este escopo permanece preliminar até a consolidação do Termo de Referência e do plano de trabalho final.

**Versão atual:** consolidada com todos os documentos locais, a reunião de 08/12/2026 e os retornos de José de 15 e 18/12/2026.  
**Última atualização do escopo:** 18/12/2026.

### Escopo geral

A consultoria tem **dois grandes blocos de trabalho**:

1. **Entender o CMR como ele funciona hoje:** mapear pessoas, processos, infraestrutura, ferramentas, dados, acessos, riscos e dependências; desenhar uma arquitetura futura integrada à Funai e apontar o que precisa ser corrigido.
2. **Preparar a futura contratação da integração:** transformar o diagnóstico em documentos de planejamento, riscos, escopo, responsabilidades, migração, governança e segurança, para que a Funai possa contratar a execução da integração com requisitos claros.

Em linguagem simples: **primeiro entender e diagnosticar; depois documentar como a integração deverá ser contratada e realizada.** A execução da migração será objeto de contratação própria e não faz parte desta consultoria.

### Escopo detalhado

#### Bloco 1 — Diagnóstico do CMR

1. **Imersão e levantamento de campo**
   - Realizar kick-off e oitivas com analistas, gestores e equipes de TI.
   - Inspecionar rack, switches, servidores, integrações e autenticação LDAP/Active Directory.
   - Coletar evidências de PostGIS, GeoServer, rede, acessos e custódia de dados.
   - Produzir atas de oitivas, matriz de stakeholders e custódia e relatório de inspeção física e lógica.

2. **Inventário tecnológico**
   - Catalogar ferramentas, aplicações, ativos físicos, versões, licenças, bancos de dados e integrações.
   - Mapear dependências, fluxo de credenciais, responsáveis e custódia das informações.
   - Entender o processamento feito pela terceirizada, inclusive uso de nuvem, tráfego externo e existência de DLP.

3. **Processos e fluxo de informação**
   - Modelar em BPMN 2.0 as seis macroetapas: obtenção das imagens, processamento, análise e marcação de polígonos, armazenamento em PostGIS, disponibilização pelo GeoServer e envio de alertas.
   - Relacionar cada etapa a pessoas, ferramentas, sistemas, dados e responsáveis.
   - Produzir caderno de processos As-Is e descritivo operacional por etapa e papel.

4. **Arquitetura atual e futura**
   - Elaborar o blueprint da arquitetura atual — As-Is.
   - Propor a arquitetura alvo integrada ao ambiente institucional — To-Be.
   - Cruzar As-Is e To-Be e construir a matriz de gaps e dependências.

5. **Compliance, segurança e plano de ação**
   - Avaliar controles de acesso, inclusive a possibilidade de um analista visualizar ou alterar polígonos de outro.
   - Examinar exposição do GeoServer, armazenamento, tráfego, logs, criptografia, nuvem e DLP.
   - Produzir parecer de conformidade e segurança, matriz de gaps e riscos e plano de ação de curto, médio e longo prazo.
   - Preparar roadmap de transição e apresentação executiva.

#### Bloco 2 — Artefatos para a futura contratação da integração

- **A1 — Estudo Técnico Preliminar (ETP):** necessidade, alternativas de mercado, avaliação de parcelamento ou objeto único, estimativa de valor e riscos preliminares.
- **A2 — Mapa de Gerenciamento de Riscos (MGR):** riscos de migração de rack e sistemas, responsáveis, respostas e atualização durante o processo de contratação.
- **A3 — Termo de Referência (TR):** escopo executável, entregas, métricas/SLA, critérios de aceite, segurança, LGPD, governança de IA quando houver, sustentabilidade, descarte e eficiência energética.
- **A4 — Caderno de inventário e matriz de gap:** ativos, licenças, sistemas, bancos, integrações, lacunas e plano de remediação antes ou durante a migração.
- **A5 — Plano de migração e cutover:** sequência por criticidade, janelas de indisponibilidade, rollback, homologação, comunicação e critérios de aceite.
- **A6 — Matriz RACI e segurança:** responsabilidades da Funai e da futura contratada, controles de ativos, dados, acessos e mudanças.
- **A7 — Termos de governança, sigilo e execução:** minutas para proteger informações e organizar demandas pontuais de migração, sujeitas à revisão jurídica da Funai.
- **Apoio à contratação:** suporte a esclarecimentos e impugnações até a homologação, conforme a proposta de 07/12.

#### Diretrizes que atravessam os dois blocos

- Seguir a **Estratégia Nacional de Governo Digital**, com atenção à interoperabilidade e ao uso da identidade gov.br quando aplicável.
- Avaliar **soluções livres e abertas com preferência, não exclusividade**, sempre que forem tecnicamente viáveis.
- Usar os modelos da AGU e da Secretaria de Governo Digital depois de validados para este caso pela Funai.
- Aplicar os requisitos legais e normativos vigentes na data de cada entrega.
- Produzir os documentos com padrão visual institucional, após recebimento das logomarcas e do manual de identidade.
- Criar um **guia de homologação com checklists** para facilitar a avaliação independente das entregas.

### Fora do escopo atual

- Processamento especializado das imagens de satélite.
- Operação ou manutenção direta do CMR.
- Execução da migração física ou lógica, que será contratada separadamente no futuro.
- Desenvolvimento de um novo sistema.
- Revisão jurídica das minutas por advogado, que deverá ser feita pela Funai ou por profissional contratado à parte.

### Pontos do escopo ainda sujeitos à confirmação

- Texto final do TR, quantidade e conteúdo definitivo dos produtos e critérios de aceite.
- Cronograma detalhado das dez semanas e conteúdo de cada encontro presencial.
- Necessidade efetiva de declarações de consulta aos catálogos e de modelos específicos da Funai.
- Aplicabilidade de requisitos de nuvem, IA, informação classificada e serviços de operação de infraestrutura ao objeto futuro.

## 1. Visão geral e situação atual

A **N2Code/CAPPEI** foi acionada pela **Fundação Nacional dos Povos Indígenas (Funai)** para consultoria sobre o **Centro de Monitoramento Remoto (CMR)**, cobrindo infraestrutura, aplicações, processos, armazenamento, compliance, fluxo de informação e preparação da futura integração.

Na reunião de 08/12, Thais declarou que já tratava a N2Code como contratada do ponto de vista do alinhamento. Entretanto, a formalização ainda depende do TR, das aprovações, da solicitação ao IEB/gestão financeira, do orçamento atualizado e do aceite/formalização. Portanto, o cérebro registra a situação como **pré-contratação**, não como execução iniciada.

## 2. Contexto institucional

- O CMR surgiu como parte da **compensação ambiental do componente indígena** no licenciamento da **UHE Belo Monte**.
- O contrato está sob gestão da **Norte Energia**, mas o serviço é prestado em função da Funai.
- Uma empresa terceirizada, ainda não identificada nos documentos, opera o CMR e gerencia sua infraestrutura dedicada.
- A consultoria está vinculada ao **PGSTI — Programa de Gestão Sustentável de Terras Indígenas**, parceria Funai/KfW.
- A proposta inicial identifica o **IEB — Instituto Internacional de Educação do Brasil** como executor/contratante da consultoria.
- A contratação atual da consultoria foi descrita como direta, sem licitação. Os artefatos A1–A7 tratam da **futura contratação da integração**, inclusive com referências a processo licitatório. São objetos diferentes; o fluxo e os papéis de Funai/IEB em cada um devem permanecer claros no TR.

## 3. Arquitetura e fluxo atual relatados

> Essas informações vêm dos relatos e propostas e ainda precisam ser validadas por inspeção e evidências.

### Infraestrutura

- Rack inteiro dedicado ao CMR, segregado do ambiente institucional e caracterizado por José como situação de **shadow IT**.
- Interligação por switch para os serviços web do CMR.
- Login por **LDAP do Microsoft Active Directory** institucional.
- Operação e gestão da infraestrutura pela terceirizada.
- José informou inicialmente que o CMR não possuía certificação ISO ou semelhante.

### Seis macroetapas do fluxo

1. Obtenção de imagens **Landsat-8** por meio do **USGS**.
2. Processamento digital pela empresa operadora do CMR.
3. Marcação visual de polígonos pelos analistas segundo a metodologia institucional.
4. Armazenamento dos polígonos em **PostGIS**.
5. Consolidação e publicação em **GeoServer**, que fornece a base geoespacial ao CMR.
6. Envio de alertas por **e-mail**.

### Perguntas técnicas prioritárias

- Onde cada dado é processado, transferido e armazenado?
- Há uso de nuvem, tráfego externo e DLP? Quais são as evidências?
- Como funcionam segregação de usuários, RLS e permissões no PostgreSQL/PostGIS?
- Quais ferramentas, versões, licenças, credenciais e integrações sustentam cada etapa?
- Como o GeoServer é exposto e protegido?
- Que dependências precisam ser tratadas antes da migração?
- Como integrar o ambiente sem perder disponibilidade, integridade, rastreabilidade e controle?

## 4. Fases, duração e encontros presenciais

### Evolução do planejamento

- **Proposta inicial de novembro:** 5 semanas de diagnóstico, R$ 48.500, uma semana presencial e três profissionais em campo.
- **Proposta de 07/12:** 8 semanas, sendo 5 de diagnóstico e 3 para artefatos A1–A7, total de R$ 66.500; uma visita opcional adicional para validar ETP/TR.
- **Reunião de 08/12:** duração ajustada para **10 semanas de projeto**, sem datas fixas, com **três encontros presenciais** — início, meio e antes da entrega final.

### Entendimento atual

- O plano de trabalho deve usar **semanas relativas do projeto**, não datas contratuais rígidas.
- Os produtos precisam de cronograma e critérios claros; pequenos ajustes nas datas de viagem são flexíveis.
- Entregas antecipadas podem ser homologadas e pagas antecipadamente, sem obrigação de esperar a semana 10.
- A primeira viagem não precisa ocorrer antes do Produto 1. O plano de trabalho pode ser construído e aprovado antes, permitindo o primeiro pagamento e a posterior mobilização.
- As visitas devem ter gestão por turnos para reservar a disponibilidade da equipe Funai, que é reduzida e tem muitas reuniões.
- A equipe total proposta é de **2 consultores sêniores e 1 analista**. Na reunião, Roberto indicou que **2 pessoas viajariam** e a terceira permaneceria trabalhando remotamente.
- O plano deve informar antecipadamente necessidades de estações de trabalho, pessoas, turnos, acessos à rede, logins e data center. Alguns acessos dependem de outras diretorias, chamados e SLA.

## 5. Entregáveis

### 5.1. Diagnóstico — cinco frentes

| Frente | Entregáveis principais |
| --- | --- |
| Imersão presencial | Atas de oitivas; matriz de stakeholders e custódia; relatório de inspeção física e lógica. |
| Inventário tecnológico | Catálogo de ferramentas e aplicações; ativos e licenças; matriz de dependências e fluxo de credenciais. |
| Processos | Caderno As-Is com BPMN 2.0 das seis macroetapas; descritivo operacional por etapa e papel. |
| Arquitetura | Blueprint As-Is; blueprint To-Be integrado; cruzamento entre os dois. |
| Compliance e riscos | Parecer de conformidade e segurança; matriz de gaps e riscos; plano de ação; roadmap de transição; apresentação executiva. |

A proposta de 07/12 prevê margem de 30% no cronograma para liberação de acessos e articulação entre setores.

### 5.2. Artefatos A1–A7 e esforço da proposta de 07/12

| Código | Artefato | Esforço estimado |
| --- | --- | ---: |
| A1 | Estudo Técnico Preliminar | 40 h |
| A2 | Mapa de Gerenciamento de Riscos | 18 h |
| A3 | Termo de Referência | 50 h |
| A4 | Caderno de inventário e matriz de gap | 16 h |
| A5 | Plano de migração e cutover | 40 h |
| A6 | Matriz RACI e segurança | 12 h |
| A7 | Termos de governança, sigilo e execução | 16 h |
|  | **Subtotal dos artefatos** | **192 h** |
|  | Apoio a esclarecimentos e impugnações | 20 h |
|  | Coordenação e revisão | 32 h |
|  | **Total indicado para a Fase 2** | **244 h** |

### 5.3. Homologação e apresentação

- **José Lobo e Marcelino Soyinka** foram designados para homologar tecnicamente os documentos.
- **Thais Gonçalves** autorizará os pagamentos a partir da homologação dos dois.
- A N2Code deverá criar guia de homologação com checklists; quem produz o documento não deve homologar nem atestar a própria qualidade.
- Os documentos devem usar identidade visual institucional. Marcelino ficou de encaminhar ou definir o uso das logomarcas **CGI, CMR, Funai e DPT**.
- A proposta prevê critérios de aceite por artefato, incluindo revisão pela Funai e, quando couber, pela assessoria jurídica.

## 6. Metodologia e diretrizes técnicas

- **BPMN 2.0:** modelagem dos processos com raias de responsabilidade, decisões e trocas de artefatos.
- **C4 Model e TOGAF:** referências propostas para organizar as visões de negócio, dados, aplicações e tecnologia.
- **ISO/IEC 27001 e 27002:** boas práticas de segurança propostas pela N2Code; não significam que o CMR seja certificado.
- **Controles a avaliar:** RLS no PostgreSQL/PostGIS, criptografia em trânsito, logs, DLP, segregação de acessos e rastreabilidade.
- **Governo digital:** interoperabilidade, login gov.br quando aplicável e preferência por soluções livres/abertas tecnicamente viáveis.
- **Modelos AGU e SGD:** utilizar os artefatos pertinentes após validação de José; a simples existência de um modelo não significa que todos os campos se apliquem ao caso.

## 7. Contratação, homologação e pagamento

### Regras já informadas

- CNPJ regular e sem inscrição em dívida ativa.
- Contratação e pagamento **por entregas**, não por horas.
- **20% na entrega do plano de trabalho**, após validação e homologação; as demais parcelas serão vinculadas aos produtos e ainda precisam ser definidas.
- Thais deseja pagar o plano de trabalho ainda em **2026**.
- José e Marcelino homologam; Thais autoriza o encaminhamento para pagamento.
- O recurso fica destinado ao projeto; entregas antecipadas podem gerar pagamento antecipado.

### Sequência consolidada a confirmar nos documentos finais

**Atualização de 18/12:** José informou que o próximo movimento interno seria a **diretoria instar o IEB a buscar fornecedores que atendam à demanda delimitada no TdR**. Ele vai verificar se o IEB já está preparado para isso ou se haverá recesso. A sequência abaixo continua sendo o entendimento anterior da reunião e precisa ser compatibilizada com essa atualização.

1. José conclui a adequação do TR às entregas acertadas.
2. Roberto e Gustavo elaboram o plano de trabalho de dez semanas e fazem o ciclo de ajustes com Thais, José e Marcelino.
3. José e Marcelino aprovam/homologam os documentos técnicos; Thais e, se exigido, a diretora de Proteção Territorial fazem as aprovações internas.
4. Thais encaminha a solicitação de contratação ao IEB/gestão financeira com TR, currículos e portfólio.
5. A gestora financeira solicita formalmente o orçamento à N2Code.
6. A N2Code responde com o orçamento atualizado, incluindo todas as despesas das três viagens.
7. O IEB contata a N2Code para aceite e formalização.
8. Os produtos são entregues, homologados e pagos progressivamente.

### Documentos empresariais solicitados

- Currículos de **Gustavo Pires e Roberto Oliveira**: [versão final compartilhada no Google Docs](https://docs.google.com/document/d/19lfb4cKjKnAHkQSm69odKC4KYcukWokG_D8aMI-mDDY/edit?usp=sharing) — **enviados a Thais em 09/12/2026**.
- Portfólio da empresa — **pendente de envio**.
- **Gustavo Pires** foi indicado como responsável pela assinatura do contrato.

## 8. Valores e propostas: o que é atual e o que é histórico

| Documento ou decisão | Valor e condição |
| --- | --- |
| Proposta inicial de novembro | **R$ 48.500** para 5 semanas de diagnóstico; viagens fora do preço. |
| Proposta de 07/12 — Fase 1 | **R$ 48.500** para diagnóstico de 5 semanas. |
| Proposta de 07/12 — Fase 2 | **R$ 18.000** para A1–A7 e apoio à contratação. |
| Proposta de 07/12 — total | **R$ 66.500**, com viagens custeadas pela contratante fora do valor e validade de 60 dias a partir da emissão. |
| Reunião de 08/12 | Solicitado novo orçamento global incluindo deslocamento, hospedagem e alimentação das **três viagens**. O valor final ficou pendente. |
| Levantamento do agente de turismo corporativo de 09/12/2026 às 16:36 | Base de **R$ 18.015** para as 3 viagens, sem mala despachada. Roberto escolheu o cenário recomendado **com bagagem despachada**, total de **R$ 19.455**. Cenário econômico de R$ 15.799 mantido apenas como histórico. |
| **Escolha de orçamento em 09/12** | **R$ 85.955** para o projeto, somando R$ 66.500 da consultoria e R$ 19.455 das viagens com bagagem despachada. Sujeito à reconfirmação das tarifas e à formalização do orçamento. |

**Atenção:** os R$ 66.500 continuam sendo valor de proposta, não de contrato assinado. A referência de trabalho escolhida é **R$ 85.955**, mas o orçamento formal deve ser atualizado e enviado quando a gestora financeira solicitar, conforme combinado na reunião.

## 9. Viagens e logística

### Decisões da reunião

- Três encontros presenciais em Brasília: início, meio e fim.
- Incluir passagens, hospedagem, alimentação e demais deslocamentos no orçamento global da N2Code, pois a Funai relatou lentidão para emitir passagens e diárias internamente.
- Dois viajantes por encontro: **Roberto Oliveira e Gustavo Pires**; o terceiro integrante da equipe permanece remoto.
- Em atualização de 09/12, foi definido que Roberto e Gustavo ficarão em **dois quartos individuais**, não em um quarto compartilhado.
- Duração e agenda de cada visita devem ser definidas no plano de trabalho, com turnos reservados e acessos solicitados antecipadamente.

### Levantamento do agente de turismo corporativo — cenário escolhido, emissão pendente

| Viagem | Semana sugerida | Janela de referência | Noites |
| --- | --- | --- | --- |
| 1 | Semana 2 | 18/01/2027 a 22/01/2027 | 4 |
| 2 | Semana 6 | 15/02/2027 a 19/02/2027 | 4 |
| 3 | Semana 10 | 15/03/2027 a 19/03/2027 | 4 |

- Início geral usado apenas como premissa no documento de viagem: **11/01/2027**.
- Origem atualizada para **Campinas/SP**, com embarque por **Viracopos (VCP)** e preferência por voos diretos para Brasília.
- Hospedagem estimada em **2 quartos individuais**, um para Roberto e outro para Gustavo.
- **Cenário escolhido por Roberto em 09/12:** **R$ 19.455**, com passagens LATAM em horário executivo, Ramada em 2 quartos individuais, traslados, mobilidade, alimentação, provisão fixa de taxas/contingência e **1 mala despachada de 23 kg por passageiro em todos os trechos**.
- **Custo total estimado do projeto:** **R$ 85.955**, somando R$ 66.500 da consultoria e R$ 19.455 das viagens.
- **Alternativa econômica não selecionada:** R$ 15.799, sem bagagem despachada, mantendo Ramada na Viagem 1 e usando Brasília Tower Hotel na Viagem 2 e Econotel by Bsb Inn na Viagem 3.
- A bagagem incluída representa adicional aproximado de R$ 480 por viagem ou R$ 1.440 nas três; antes da emissão, comparar mala avulsa com família tarifária intermediária para preservar o melhor custo e as regras adequadas.
- O levantamento foi realizado pelo agente em **09/12/2026 às 16:36 (BRT)**, com validade estimada de 24 horas e disponibilidade dinâmica; preços e condições precisam ser reconfirmados antes da emissão.
- A escolha do cenário está registrada, mas **não há reserva, emissão ou aprovação contratual final**.

### Local de trabalho

- Endereço confirmado por José no WhatsApp: **SCS, Quadra 09, Torre B — Ed. Parque Cidade Corporate, Asa Sul, Brasília/DF**.
- O documento de viagem acrescenta **2º andar, CEP 70297-400**; confirmar esses detalhes antes da primeira visita.

## 10. Pessoas e organizações

| Pessoa ou organização | Papel conhecido |
| --- | --- |
| **José Fernandes de Lobo Ferreira Filho — Funai, DIACON/CGI/DPT** | Contato da demanda, articulação do TR, compartilhamento de normas e homologação técnica. |
| **Thais Dias Gonçalves — Funai** | Coordenadora-Geral de Inteligência; conduz a contratação, aprova o plano e autoriza pagamentos após homologação. |
| **Marcelino Soyinka Santos Dantas — Funai** | Coordenador de Monitoramento e Produção de Informações; gestão de fato do CMR, homologação técnica e apoio às logomarcas. |
| **Diretora de Proteção Territorial — Funai** | Provável aprovadora adicional do TR; nome não informado. |
| **Roberto Oliveira — CAPPEI/N2Code** | Relacionamento, arquitetura da consultoria, planejamento e produção técnica. |
| **Gustavo Pires — N2Code** | Sócio, responsável pela assinatura do contrato, documentos empresariais, orçamento e planejamento. |
| **Roberto Santos — N2Code** | Destinatário da proposta por e-mail; papel específico não detalhado. |
| **Empresa operadora do CMR** | Opera o CMR e a infraestrutura e realiza o processamento das imagens; razão social não informada. |
| **Norte Energia** | Gestora do contrato associado à origem do CMR. |
| **IEB** | Ente executor/contratante da consultoria no contexto PGSTI/KfW. |
| **KfW** | Banco de fomento alemão parceiro da Funai. |
| **Secretaria de Governo Digital e AGU** | Referências de normas, modelos, catálogos e artefatos de contratação de TIC. |

**Contatos documentados:**

- José: `jose.fernandes@funai.gov.br`.
- Thais: `thais.goncalves@funai.gov.br`.
- Marcelino: `marcelino.dantas@funai.gov.br`.
- Gustavo: `gustavo@n2midia.com.br`.
- Roberto Santos: `roberto@n2midia.com.br`.
- Roberto Oliveira: `ajudavip@gmail.com`.
- No WhatsApp, José também indicou `cgi@funai.com.br`; confirmar esse domínio antes de novo envio.

## 11. Referencial normativo

A coleta oficial está em `normativos/`, com índice em [[normativos/INDICE]] e manifesto de hashes em `normativos/manifest_downloads.json`.

### Por artefato

- **A1 — ETP:** Lei nº 14.133/2021, art. 18, I e § 1º; IN SEGES/ME nº 58/2022; IN SGD/ME nº 94/2022, art. 9º, II, e art. 11; Portaria SGD/MGI nº 5.950/2023 se houver nuvem.
- **A2 — MGR:** Lei nº 14.133/2021, art. 18, X; IN SGD/ME nº 94/2022, art. 9º, III, e art. 38.
- **A3 — TR:** Lei nº 14.133/2021, art. 6º, XXIII, e art. 18, II; IN SEGES/ME nº 81/2022; IN SGD/ME nº 94/2022, art. 9º, IV, e arts. 12 a 24; LGPD; IN GSI/PR nº 1/2020; Portarias SGD/MGI nº 1.070/2023 e nº 5.921/2026 quando aplicáveis.
- **A4 — Inventário e gaps:** Lei nº 14.133/2021, art. 6º, XXIII, “a” e “c”, e art. 40, § 1º; IN SGD/ME nº 94/2022, art. 14, I e II, e art. 16.
- **A5 — Migração e cutover:** IN SGD/ME nº 94/2022, art. 18, II e III.
- **A6 — RACI e segurança:** IN SGD/ME nº 94/2022, art. 15 e art. 18, I; IN GSI/PR nº 5/2021; usar o **Decreto nº 12.572/2025** como PNSI atual, em vez do revogado Decreto nº 9.637/2018.
- **A7 — Governança e sigilo:** IN SGD/ME nº 94/2022, art. 18, V, “a” e “b”, e art. 32.
- **Alçadas e atas:** IN SGD/MGI nº 6/2023 com alterações da IN SGD/MGI nº 86/2025.

### Correções registradas na pesquisa oficial

- A Portaria SGD/MGI nº 5.921 é de **22/07/2026**, publicada em 24/07 e vigente desde 01/09/2026; “setembro de 2026” no e-mail corresponde à vigência, não à data do ato.
- A IN SGD/MGI nº 86/2025 altera a **IN nº 6/2023**, não diretamente a IN nº 94/2022.
- O Decreto nº 9.637/2018 está revogado pelo Decreto nº 12.572/2025.
- A ENGD usa a revisão da Portaria SGD/MGI nº 5.395/2026, que revogou a Portaria nº 4.248/2024.
- A Portaria nº 1.070/2023 deve ser lida com as alterações de 2024, 2025 e 2026.
- A IN GSI/PR nº 1/2020 foi obtida em consolidação com a IN nº 9/2026; a IN nº 5/2021 foi complementada pela IN nº 8/2025 para informação classificada em nuvem.

### Downloads e limitações

- Foram organizados **33 documentos oficiais**, sendo 14 PDFs e 19 documentos em Markdown, além do índice e do manifesto.
- O texto integral de normas ISO é comercial; não foram usadas cópias não autorizadas. O índice contém os catálogos oficiais e um guia público gratuito da família ISO 9000.
- A expressão genérica “normas complementares de segurança cibernética” não identifica todos os documentos exigidos. O portal do GSI e os principais atos atuais foram incluídos, mas a pasta institucional prometida por José continua necessária.

## 12. Acessos, arquivos e colaboração

- Antes da consultoria, a Funai pode compartilhar documentos por **OneDrive** com e-mails externos, sem necessidade de conta institucional.
- Durante a execução, a expectativa é disponibilizar estações de trabalho e acessos dedicados.
- Acessos ao data center e logins de rede dependem de outras diretorias, abertura prévia de chamados e cumprimento de SLA.
- O plano de trabalho deve listar essas dependências e solicitá-las assim que as datas de viagem forem conhecidas.

## 13. Cronologia consolidada

| Data | Evento |
| --- | --- |
| **27/10/2026** | Alinhamento inicial por WhatsApp: origem do CMR, infraestrutura, fluxo, necessidades de inventário, compliance e gap; contratação por entregas e possibilidade de 20% no plano. |
| **30/11/2026** | José reafirma prioridade, mas informa atrasos por demandas operacionais e equipe reduzida. |
| **04/12/2026** | José envia e-mail detalhando ETP, MGR, TR e anexos técnicos, com bases normativas. |
| **07/12/2026** | Proposta N2Code v2: duas fases, 8 semanas, R$ 66.500 e 244 horas para a Fase 2. |
| **08/12/2026** | Reunião com Thais, José, Marcelino, Roberto e Gustavo: 10 semanas, três visitas, viagens no orçamento, homologação por José/Marcelino, diretrizes de governo digital e preparação de currículos/portfólio. |
| **09/12/2026** | Consolidação do cérebro e das normas; cotação das viagens e escolha do cenário recomendado com bagagem despachada, totalizando R$ 19.455 em viagens e R$ 85.955 para o projeto. |
| **10/12/2026** | Conteúdo da pasta `CLIENTES/N2CODE/FUNAI` centralizado em `CLIENTES/FUNAI`, conferido por hash; `CLIENTES/FUNAI` passa a ser o ponto único de guarda do projeto. |
| **14/12/2026** | Roberto criou grupo no WhatsApp com a equipe para alinhar passos e informações e avisou José que o valor já contemplava 3 viagens para 2 pessoas, com 4 noites em Brasília. José informou que finalizaria o TdR naquele dia; perguntado se precisava de algo da equipe, respondeu que não. |
| **15/12/2026** | José concluiu o TdR na tarde de 14/12, encaminhou às chefias da Funai, que deram recebimento, e avisou que informaria o andamento. O documento segue em análise interna na Funai; ainda não há retorno sobre conteúdo, prazos ou aprovação. |
| **18/12/2026** | A equipe perguntou se faltava algo do seu lado e sobre contrato, plano inicial e possibilidade de sinal ainda em 2026. José informou que as chefias ainda não haviam retornado, provavelmente por evento institucional na semana, e que a parte da N2Code/CAPPEI estava em ordem. Explicou que a diretoria instaria o IEB a buscar fornecedores que atendam à demanda do TdR e que verificaria a prontidão e o recesso do IEB. Não houve resposta que confirme contratação ou pagamento neste ano. |

## 14. Ações pendentes

### N2Code/CAPPEI — Roberto e Gustavo

- [ ] Elaborar plano de trabalho de **10 semanas**, com atividades, produtos, critérios de aceite, turnos, recursos e acessos necessários.
- [ ] Preparar e enviar o orçamento atualizado com as três viagens quando a gestora financeira solicitar; o valor com 3 viagens para 2 pessoas e 4 noites por viagem já foi comunicado a José em 14/12/2026.
- [x] Enviar a Thais os currículos de Gustavo e Roberto — [versão final](https://docs.google.com/document/d/19lfb4cKjKnAHkQSm69odKC4KYcukWokG_D8aMI-mDDY/edit?usp=sharing) — concluído em 09/12/2026.
- [ ] Enviar o portfólio da empresa a Thais, conforme solicitação.
- [ ] Criar guia de homologação com checklists.
- [ ] Preparar a estimativa de deslocamentos sem emitir passagens ou reservas antes da aprovação.

### Funai

- [ ] **José:** acompanhar retorno das chefias e verificar se o IEB já está preparado para buscar fornecedores ou se entrará em recesso.
- [x] **José:** concluir o TdR — concluído na tarde de 14/12/2026, encaminhado às chefias da Funai e recebido por elas; em 18/12 seguia sem retorno de conteúdo, prazos ou aprovação.
- [ ] **José:** compartilhar a pasta de normas e modelos.
- [ ] **José:** validar se os modelos AGU atendem à contratação.
- [ ] **Thais:** conduzir aprovações, solicitação de contratação e autorizações de pagamento.
- [ ] **Marcelino:** enviar/definir logomarcas CGI, CMR, Funai e DPT.
- [ ] **Equipe Funai:** organizar turnos, estações, chamados e acessos após o plano indicar as necessidades.

### Pontos de esclarecimento conjunto

- [ ] Confirmar o fluxo final entre Funai, Thais, diretoria, IEB e gestora financeira.
- [ ] Confirmar as parcelas restantes e os critérios de aceite por produto.
- [ ] Confirmar as datas e a duração de cada viagem e quem será o segundo viajante.
- [ ] Confirmar quais normas complementares, declarações de catálogo e modelos institucionais serão obrigatórios.
- [ ] Confirmar se existe política de governança de IA na Funai e se o objeto futuro utilizará IA, nuvem ou informação classificada.
- [ ] Revalidar todas as normas na entrega de cada produto.

## 15. Registro dos arquivos analisados

| Arquivo | Conteúdo aproveitado |
| --- | --- |
| `referências/conversas/2026-12-09_conversa-whatsapp-funai_v1.zip` | Conversa completa de WhatsApp em `chat.md` e `chat.txt`, de 27/10 a 08/12. |
| `documentos/correspondência/2026-12-04_email-funai-detalhamento-artefatos-cmr_v1.pdf` | E-mail de 04/12 com A1–A7, conteúdo esperado e base normativa. |
| `referências/duplicados/2026-11-16_proposta-n2code-cmr-funai_v1_copia.pdf` | Cópia idêntica da proposta inicial de novembro, mantida só para conferência: diagnóstico, cinco frentes, R$ 48.500 e 5 semanas. |
| `documentos/propostas/2026-12-07_proposta-n2code-cmr-funai_v2.pdf` | Duas fases, A1–A7 detalhados, esforço, critérios de aceite e R$ 66.500. |
| `documentos/reuniões/2026-12-08_reuniao-funai-anotacoes-gemini_v1.md` | Resumo, decisões e transcrição integral da reunião de 08/12. |
| `viagens/2026-12-09_planejamento-cotacao-viagens-brasilia_v1.md` | Cotação do agente de turismo corporativo para Campinas/VCP, voos, hotéis em quartos individuais, mobilidade, alimentação e cenários recomendado e econômico das três viagens. |
| `referências/imagens/jornada-projeto-funai.jpeg` e `referências/imagens/jornada-funai-fases-e-artefatos.webp` | Versões visuais da jornada de consultoria, fases, marcos e artefatos A1–A7. |
| `referências/imagens/2026-10-27_ata-visual-alinhamento_v1.jpeg` | Ata visual do alinhamento preliminar de 27/10. |
| `documentos/atas/2026-10-27_ata-alinhamento-funai-cmr_v1.md` e `.docx` | Ata do alinhamento preliminar por WhatsApp (27/10): escopo, dores, modelo de proposta por horas e próximos passos. |
| `documentos/atas/2026-11-05_ata-reuniao-funai-cmr_v1.md` | Ata da reunião de 05/11 (Google Meet): contexto do CMR, responsáveis e encaminhamentos. |
| `documentos/propostas/2026-11-16_proposta-n2code-cmr-funai_v1.md` e `.pdf` | Resumo e PDF da proposta v1 de 16/11: diagnóstico de infraestrutura, BPMN, arquitetura e compliance. |
| `documentos/propostas/2026-12-07_proposta-n2code-artefatos-integracao-cmr_v2.md` e `.pdf` | Proposta complementar v2 sobre os artefatos A1–A7 para a contratação da integração, com alerta de conflito de interesse. |
| `documentos/pesquisas/2026-12-07_pesquisa-normativa-artefatos-cmr.md` | Pesquisa normativa e de riscos que embasa a proposta v2; não é parecer jurídico. |
| `documentos/propostas/2026-12-07_proposta-n2code-cmr-funai_v2.html` | Fonte HTML da proposta v2. |
| `documentos/formulários/formulario-mestre-funai_v01.xlsx` | Formulário mestre de levantamento de dados do projeto. |
| `currículos/curriculo_roberto-oliveira.md`, `currículos/curriculo_gustavo-pires.md` e `currículos/curriculo_lattes.pdf` | Currículos dos dois consultores e o Lattes em PDF. |
| `README.md` | Identificação pública e descrição resumida do repositório. |
| `normativos/` | Leis, atos normativos, guias e referências oficiais pesquisados nesta consolidação. |

## 16. Regra financeira da sociedade

A regra será aplicada **sobre o valor bruto de cada parcela efetivamente recebida**:

| Destinação | Percentual do bruto | Controle |
| --- | ---: | --- |
| Provisão para tributos | **10%** | Manter em conta separada para as obrigações fiscais. |
| Uso de IA por Roberto Oliveira | **5%** | Destinar a gastos com tokens e ferramentas de IA, com controle de consumo e comprovantes. |
| CAPPEI | **42,5%** | Metade dos 85% restantes. |
| N2Code | **42,5%** | Metade dos 85% restantes. |

```text
Líquido para divisão = bruto − 10% de tributos − 5% de IA
CAPPEI = líquido ÷ 2
N2Code = líquido ÷ 2
```

### Referência para o projeto de R$ 85.955,00

- Tributos: **R$ 8.595,50**;
- Reserva de IA para Roberto: **R$ 4.297,75**;
- Líquido para divisão: **R$ 73.061,75**;
- CAPPEI e N2Code: **R$ 36.530,875 cada uma antes do arredondamento**.

A diferença de meio centavo deverá ser ajustada em cada recebimento, com compensação na parcela seguinte ou na conciliação final. A divisão definitiva será calculada por parcela recebida. A provisão de 10% não substitui a apuração tributária efetiva, que deverá ser confirmada com a contabilidade.

**Área administrativa:** [[Administração/README|Administração do Projeto Funai]]  
**Regra completa:** [[Administração/financeiro/regra_financeira_sociedade|Regra financeira da sociedade]]  
**Controle operacional:** [controle_de_parcelas.csv](Administração/financeiro/controle_de_parcelas.csv)

## 17. Organização da pasta do projeto

Em **10/12/2026**, todo o conteúdo que estava em `CLIENTES/N2CODE/FUNAI` foi copiado e conferido por hash SHA-256 em `CLIENTES/FUNAI`, que passou a ser o **único ponto de guarda** dos documentos. No mesmo dia, a pasta foi reorganizada por natureza de documento, mantendo os nomes dos arquivos para não quebrar os wikilinks entre as notas. Em **10/12/2026** também, `CLIENTES/FUNAI` passou a ser a **raiz do repositório Git**, com todo o conteúdo versionado.

```text
CLIENTES/FUNAI/  (raiz do repositório Git)
├── README.md               identificação do repositório
├── INDICE.md               índice da pasta do projeto
├── CEREBRO.md              este cérebro
├── normativos/             leis, decretos, INs, portarias, guias e manifestos
├── Administração/          contratos, notas fiscais, faturas e controle financeiro (uso interno)
├── documentos/
│   ├── atas/               atas de 27/10/2026 (.md e .docx) e de 05/11/2026 (.md)
│   ├── propostas/          propostas v1, v2 e complementar de artefatos (.md, .pdf, .html)
│   ├── pesquisas/          pesquisa normativa e de riscos da proposta v2
│   ├── reuniões/           transcrição da reunião de 08/12/2026
│   ├── correspondência/    e-mail de 04/12/2026 com o detalhamento dos artefatos
│   └── formulários/        formulário mestre de levantamento de dados
├── currículos/             currículos de Roberto e Gustavo e Lattes
├── viagens/                planejamento e cotação das três viagens a Brasília
└── referências/
    ├── conversas/          conversa de WhatsApp do projeto (.zip)
    ├── imagens/            jornada, fases e ata visual
    └── duplicados/         cópia idêntica da proposta v1, guardada só para conferência
```

**Regras de guarda:**

- Documentos de trabalho que chegam por e-mail, WhatsApp ou reunião vão para `documentos/`, na subpasta da categoria.
- Materiais de apoio (conversas, imagens, cópias) ficam em `referências/`.
- Assuntos financeiros, fiscais e contratuais ficam em `Administração/`. **Atenção:** desde 10/12/2026 o repositório é público e também versiona essa pasta, por decisão expressa do Roberto; contratos, notas fiscais e comprovantes só entram depois de conferidos.
- O cérebro do projeto, as normas e o histórico versionado ficam na raiz do repositório.
- Novos documentos não devem ser gravados em `CLIENTES/N2CODE/FUNAI`, que em 10/12/2026 ficou apenas com um `README.md` de atalho, depois da conferência e da remoção dos originais.
- A configuração local do Obsidian (`.obsidian/`) fica no `.gitignore` e não é versionada.

## Notas relacionadas

- [[README]]
- [[normativos/INDICE|Índice de leis, normas e referências]]
- [[Administração/README|Administração do Projeto Funai]]
- [[Administração/financeiro/regra_financeira_sociedade|Regra financeira da sociedade]]
