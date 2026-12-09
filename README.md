# UNEB PREPARA

Plataforma local de preparação para o Vestibular UNEB 2027.

O objetivo é ensinar o conteúdo programático com contexto: o que cada área estuda, como o conhecimento se desenvolveu, por que os conceitos foram criados ou investigados, como funcionam e como aplicá-los em questões no nível do vestibular.

## Executar localmente

A aplicação é estática e não precisa de banco de dados, Composer, npm ou login.

### Com Python

\`\`\`bash
git clone https://github.com/AlefLorenzo/Studing.git
cd Studing
python -m http.server 8000
\`\`\`

Abra http://localhost:8000.

### Com PHP / XAMPP

Copie a pasta para \`C:\\xampp\\htdocs\\Studing\`, inicie o Apache e abra:

\`\`\`
http://localhost/Studing/
\`\`\`

Também é possível iniciar o servidor embutido do PHP:

\`\`\`bash
php -S localhost:8000
\`\`\`

Depois abra http://localhost:8000.

## O que a plataforma contém

- Catálogo de 12 matérias/trilhas, 49 módulos e 328 tópicos organizados a partir do programa do edital.
- Guia aprofundado de cada matéria: origem e desenvolvimento, por que a área existe, como o conhecimento funciona, conceitos centrais, aplicações e erros de interpretação.
- Guia explicativo em cada um dos 49 módulos.
- Contexto didático em cada uma das 328 páginas de assunto, com perguntas para verificar compreensão.
- 42 pacotes de fórmulas e 69 relações matemáticas/físicas/químicas/biológicas/geográficas explicadas, com origem, justificativa, dedução ou construção, símbolos, condições de validade, exemplo e erro comum.
- 12 capítulos-modelo aprofundados, um em cada matéria/trilha, com 11 exemplos resolvidos por capítulo, contexto histórico, finalidade, funcionamento e questões autorais.
- Aulas didáticas iniciais e avançadas, exercícios, avaliações e correções comentadas.
- Páginas com explicação da matéria e do módulo; nos tópicos de fórmula, a camada comum mostra origem, dedução, símbolos, unidades, condições de validade e erros frequentes.
- Oficina de redação com tipos textuais, gêneros, perspectivas, modelo de 22 linhas comentado e editor de rascunho.
- Biblioteca com provas oficiais anteriores e fontes externas.
- Registro de progresso, favoritos, notas, leitura das obras e rascunhos.
- Exportação e importação de backup JSON.
- Layout responsivo e PWA com cache dos arquivos principais após a primeira visita servida por localhost.
- Interface de leitura em formato de apostila: coluna única, tipografia confortável, explicações em sequência, exemplos expansíveis e navegação por módulos recolhíveis.
- Página inicial simplificada para selecionar uma matéria ou continuar a última aula, sem painel cheio de indicadores e cartões.

## Como o conteúdo é apresentado

Cada matéria começa explicando sua história, finalidade e modo de investigação. Cada módulo apresenta seus objetivos, relações e sequência de estudo. Cada assunto mostra seu papel dentro do módulo e da matéria.

Nos tópicos com fórmulas, a plataforma diferencia:
- **Definição:** relação estabelecida por convenção ou por grandeza definida.
- **Dedução:** expressão obtida a partir de definições, propriedades ou equações anteriores.
- **Lei empírica:** relação identificada experimentalmente, válida nas condições descritas.
- **Modelo:** aproximação que depende de hipóteses, como gás ideal ou movimento com aceleração constante.

A história de uma fórmula não é reduzida a um inventor quando houve desenvolvimento coletivo ou antecedentes em várias civilizações.

## Transparência sobre a profundidade

Todos os assuntos possuem contexto, propósito, relação com o módulo e roteiro de aprendizagem. Os 12 capítulos-modelo publicados nesta atualização já seguem o padrão de 11 exemplos resolvidos. Nem todos os 328 tópicos têm ainda uma aula autoral completa nesse mesmo padrão e uma avaliação específica. Os tópicos que ainda não possuem essa aula continuam identificados como conteúdo em aprofundamento; a página não apresenta uma avaliação genérica como se medisse domínio do assunto.

As questões autorais são inspiradas no perfil de leitura, contextualização e raciocínio observado nas provas anteriores. Não são questões oficiais e não reproduzem enunciados integrais de terceiros.

## Fontes normativas e didáticas

- Edital UNEB 2027: https://editais.uneb.br/edital_082_2026
- Portal do Vestibular UNEB: https://www.vestibular.uneb.br/
- Anexo programático: Edital nº 082/2026, Anexos II e III.
- OpenStax Physics: https://openstax.org/subjects/science
- OpenStax Chemistry: https://openstax.org/subjects/science
- IUPAC Gold Book: https://goldbook.iupac.org/
- BIPM — Sistema Internacional: https://www.bipm.org/en/measurement-units/si-defining-constants
- MacTutor History of Mathematics: https://mathshistory.st-andrews.ac.uk/

As fontes externas apoiam definições, história e deduções; o edital e suas retificações continuam sendo a referência para o que pode ser cobrado.

## Verificação do projeto

Com Node.js instalado, execute:

\`\`\`bash
node tests/sanity.js
\`\`\`

O teste verifica IDs únicos, referências entre aulas e tópicos, conteúdo mínimo das aulas, módulos com guias, fórmulas com origem e dedução, alternativas, gabaritos, redação, fontes, ordem dos scripts e sintaxe JavaScript.

## Documentação

- \`docs/CONTEUDO-E-ROADMAP.md\` — escopo do edital e estado do conteúdo.
- \`docs/ANALISE-PROVAS-REDAÇÃO.md\` — observações das provas anteriores e orientação de redação.
- \`docs/METODO-DIDATICO.md\` — método de aprendizagem.
- \`docs/GUIA-APROFUNDAMENTO-E-FORMULAS.md\` — padrão de explicação e fórmulas.

## Privacidade e aviso

O progresso é guardado no armazenamento local do navegador (\`localStorage\`) deste dispositivo. Não há conta, sincronização na nuvem ou envio automático de dados. Exporte um backup regularmente.

UNEB PREPARA é um projeto independente e não é mantido, aprovado ou associado oficialmente à Universidade do Estado da Bahia. Materiais externos permanecem sujeitos aos direitos autorais e às condições dos respectivos titulares.
