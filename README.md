# UNEB PREPARA

Plataforma local de preparação para o Vestibular UNEB 2027.

O objetivo é ensinar o conteúdo programático por etapas — do fundamento à aplicação em questões no nível do vestibular —, com aulas autorais, exemplos resolvidos, avaliações, redação comentada e acompanhamento do progresso.

## Executar localmente

A aplicação é estática e não precisa de banco de dados, Composer, npm ou login.

### Com Python

1. Instale Python 3.
2. Clone o repositório:

\`\`\`bash
git clone https://github.com/AlefLorenzo/Studing.git
cd Studing
\`\`\`

3. Inicie o servidor local:

\`\`\`bash
python -m http.server 8000
\`\`\`

4. Abra http://localhost:8000.

### Com PHP / XAMPP

Copie a pasta para \`C:\\xampp\\htdocs\\Studing\`, inicie o Apache e abra:

\`\`\`
http://localhost/Studing/
\`\`\`

Também é possível usar o servidor embutido do PHP:

\`\`\`bash
php -S localhost:8000
\`\`\`

Depois acesse http://localhost:8000.

## O que esta versão contém

- Catálogo de matérias, módulos e tópicos relacionado ao Anexo II do edital.
- Dez obras literárias do Anexo III.
- Painel, busca, filtros por área, progresso por assunto e favoritos.
- Aulas autorais iniciais com fundamentos, explicações, exemplos, erros comuns, resumos e flashcards.
- Aulas avançadas adicionais em História, Geografia, Matemática, Física, Química, Biologia e Português.
- Questões de aprofundamento no formato A–E, com comentário da resposta e análise individual das alternativas.
- Oficina de redação com distinção entre tipos textuais e gêneros, perspectivas argumentativas e comentário linha por linha de um modelo de 22 linhas.
- Biblioteca com links para cadernos e páginas oficiais de provas anteriores de 2024, 2025 e 2026.
- Registro de estudo, resultados, favoritos, leitura das obras e rascunhos de redação.
- Exportação e importação de backup JSON.
- Layout responsivo e PWA com cache dos arquivos principais após a primeira visita por servidor local.

## Conteúdo: escopo e transparência

O catálogo completo não significa que todas as aulas profundas já estejam escritas. Os tópicos sem aula autoral publicada continuam identificados como **roteiro do edital / em preparação** e não recebem avaliações genéricas disfarçadas de prova do assunto.

As questões autorais são inspiradas no tipo de leitura, contextualização e raciocínio observado nas provas anteriores. Elas não são questões oficiais e não reproduzem enunciados protegidos.

A oficina de redação ensina vários tipos textuais e gêneros para ampliar a compreensão. Entretanto, o estudante deve seguir o comando específico da prova: os cadernos recentes consultados solicitam texto dissertativo-argumentativo e as instruções das edições 2025 e 2026 indicam 20 a 30 linhas. O edital da edição atual prevalece em caso de divergência.

## Provas oficiais na biblioteca

A aplicação inclui links de consulta para cadernos e páginas oficiais:

- UNEB 2026 — 1º dia: https://vestibular2026.uneb.br/wp-content/uploads/2026/02/28265-VESTIBULAR-UNEB-2026-1-DIA-1-MATRIZ.pdf
- UNEB 2026 — 2º dia: https://vestibular2026.uneb.br/wp-content/uploads/2026/02/28264-VESTIBULAR-UNEB-2026-2-DIA-1-MATRIZ.pdf
- UNEB 2025 — 1º dia (versão Francês): https://vestibular2025.uneb.br/wp-content/uploads/2025/01/24470-VESTIBULAR-3-MATRIZ-Frances.pdf
- UNEB 2025 — 2º dia: https://vestibular2025.uneb.br/wp-content/uploads/2025/01/24469-VESTIBULAR-1-MATRIZ-1.pdf
- UNEB 2025 — página de espelhos: https://vestibular2025.uneb.br/?p=149
- UNEB 2024 — 1º dia: https://vestibular2024.uneb.br/wp-content/uploads/2023/12/PROVA-MATRIZ-DIA-1-2-MATRIZ.pdf
- Acervo de provas anteriores: https://vestibular2022.uneb.br/provas-vestibulares-anteriores/

Confira sempre as retificações, os comunicados e o caderno correspondente à sua edição em https://www.vestibular.uneb.br/.

## Progresso e privacidade

O progresso é guardado no armazenamento local do navegador (\`localStorage\`) deste dispositivo. Não existe conta, sincronização na nuvem ou envio automático de dados.

Exporte o backup regularmente. Limpar os dados do navegador remove o progresso salvo. Vídeos e documentos externos exigem internet; os arquivos principais do site podem ser armazenados pelo PWA depois da primeira visita servida por localhost.

## Verificação do projeto

Com Node.js instalado, execute:

\`\`\`bash
node tests/sanity.js
\`\`\`

O teste verifica IDs duplicados, referências entre aulas e tópicos, conteúdo mínimo das aulas, alternativas, gabaritos, critérios da redação, modelo de 22 linhas, fontes de provas anteriores, ordem dos scripts e sintaxe JavaScript.

## Documentação adicional

- \`docs/CONTEUDO-E-ROADMAP.md\` — escopo do edital e evolução do catálogo.
- \`docs/ANALISE-PROVAS-REDAÇÃO.md\` — observações das provas anteriores e orientação de redação.
- \`docs/METODO-DIDATICO.md\` — padrão pedagógico e ciclo de aprendizagem.

## Aviso

UNEB PREPARA é um projeto independente de estudo e não é mantido, aprovado ou associado oficialmente à Universidade do Estado da Bahia. Materiais externos permanecem sujeitos aos direitos autorais e às condições de seus respectivos titulares.
