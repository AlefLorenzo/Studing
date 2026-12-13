const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const windowObject = {};
const sandbox = { window: windowObject };
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function runSyntax(source, label) {
  try {
    new Function(source);
  } catch (error) {
    throw new Error(label + " contém erro de sintaxe: " + error.message);
  }
}

vm.runInNewContext(read("assets/js/data.js"), sandbox, { filename: "data.js" });
vm.runInNewContext(read("assets/js/advanced.js"), sandbox, { filename: "advanced.js" });
vm.runInNewContext(read("assets/js/essay-research.js"), sandbox, { filename: "essay-research.js" });
vm.runInNewContext(read("assets/js/essay-models.js"), sandbox, { filename: "essay-models.js" });
vm.runInNewContext(read("assets/js/essay-models-extra.js"), sandbox, { filename: "essay-models-extra.js" });
vm.runInNewContext(read("assets/js/math-render.js"), sandbox, { filename: "math-render.js" });
vm.runInNewContext(read("assets/js/lesson-standard.js"), sandbox, { filename: "lesson-standard.js" });
vm.runInNewContext(read("assets/js/learning.js"), sandbox, { filename: "learning.js" });
vm.runInNewContext(read("assets/js/study-books.js"), sandbox, { filename: "study-books.js" });

const data = windowObject.UNEB_STUDY_DATA;
assert(data && Array.isArray(data.subjects), "Catálogo de matérias não carregou.");

assert(windowObject.UNEB_MATH_RENDERER && typeof windowObject.UNEB_MATH_RENDERER.render === "function", "Renderizador matemático não carregou.");
const quadraticMath = windowObject.UNEB_MATH_RENDERER.render("x = (−b ± √(b² − 4ac))/(2a)");
assert(quadraticMath.includes("math-fraction"), "A fórmula quadrática deve exibir fração empilhada.");
assert(quadraticMath.includes("math-numerator") && quadraticMath.includes("math-denominator"), "A fração deve separar numerador e denominador.");
const nestedMath = windowObject.UNEB_MATH_RENDERER.render("F = G · (m₁m₂/r²)");
assert(nestedMath.includes("math-fraction"), "Frações dentro de parênteses devem ser formatadas.");
const chainMath = windowObject.UNEB_MATH_RENDERER.render("n₁/ν₁ = n₂/ν₂");
assert((chainMath.match(/math-fraction/g) || []).length === 2, "Equações com duas razões devem renderizar ambas as frações.");
const compoundMath = windowObject.UNEB_MATH_RENDERER.render("v = λf = λ/T");
assert(compoundMath.includes("math-fraction"), "Equações encadeadas devem preservar e formatar a fração final.");


assert(data.essayLibrary && Array.isArray(data.essayLibrary.essays), "Biblioteca de redações não carregou.");
assert(Array.isArray(data.essayModels) && data.essayModels.length >= 30, "A biblioteca precisa apresentar pelo menos 30 redações completas dentro do site.");
for (const model of data.essayModels) {
  assert(model.id && model.title && model.theme && model.thesis && model.strategy, "Modelo de redação sem identificação ou projeto de texto.");
  assert(Array.isArray(model.paragraphs) && model.paragraphs.length === 4, "Cada redação integral deve apresentar introdução, dois desenvolvimentos e conclusão.");
  const fullText = model.paragraphs.map(paragraph => paragraph.text).join(" ");
  assert(fullText.split(/\s+/).length >= 180, "Redação integral muito curta: " + model.id);
  for (const paragraph of model.paragraphs) {
    assert(paragraph.label && paragraph.text && paragraph.highlight && paragraph.comment && paragraph.improve, "Análise do parágrafo incompleta: " + model.id);
    assert(paragraph.text.includes(paragraph.highlight), "Destaque não aparece no texto integral: " + model.id);
  }
}
assert(data.essayLibrary.essays.length >= 30, "A biblioteca precisa conter pelo menos 30 redações.");
const essayIds = new Set();
for (const essay of data.essayLibrary.essays) {
  assert(essay.id && !essayIds.has(essay.id), "ID de redação ausente ou duplicado.");
  essayIds.add(essay.id);
  assert(essay.author && essay.year && essay.theme && essay.url, "Referência de redação incompleta: " + essay.id);
  assert(essay.score && essay.repertoire && essay.opening && essay.strength && essay.studyQuestion && essay.watchOut && essay.analysisFocus && essay.howToImprove, "Ficha de análise incompleta: " + essay.id);
  assert(/^https:\/\//.test(essay.url), "Fonte externa inválida: " + essay.id);
}
assert(data.essayLibrary.sourceUrl && data.essayLibrary.sourceNote, "A biblioteca precisa informar origem e limites de uso.");



const studyBooks = windowObject.UNEB_STUDY_BOOKS;
assert(studyBooks && Object.keys(studyBooks).length === data.subjects.length, "Cada disciplina precisa de uma apostila.");
let bookTopicCount = 0;
for (const subject of data.subjects) {
  const book = studyBooks[subject.id];
  assert(book && book.pages.length === 10, "A disciplina precisa ter exatamente dez páginas: " + subject.id);
  const covered = new Set();
  for (const page of book.pages) {
    assert(page.title && page.explanation && page.worked && page.examFocus && page.commonError && page.question && page.answer, "Página sem conteúdo didático completo: " + subject.id);
    for (const topic of page.topics) {
      assert(!covered.has(topic.id), "Tópico repetido nas páginas da apostila: " + topic.id);
      covered.add(topic.id); bookTopicCount++;
    }
  }
  const expected = subject.modules.flatMap(module => module.topics.map(topic => topic.id));
  assert(covered.size === expected.length && expected.every(id => covered.has(id)), "Apostila não cobre todos os tópicos do edital: " + subject.id);
}

const subjectIds = new Set();
const topicIds = new Set();
let totalTopics = 0;

for (const subject of data.subjects) {
  assert(subject.id && subject.name && subject.area, "Matéria sem identificador, nome ou área.");
  assert(!subjectIds.has(subject.id), "ID de matéria duplicado: " + subject.id);
  subjectIds.add(subject.id);
  assert(Array.isArray(subject.modules) && subject.modules.length > 0, "Matéria sem módulos: " + subject.name);

  for (const module of subject.modules) {
    assert(module.title && Array.isArray(module.topics), "Módulo malformado em " + subject.name);
    for (const topic of module.topics) {
      assert(topic.id && topic.title, "Tópico sem identificador ou título.");
      assert(!topicIds.has(topic.id), "ID de tópico duplicado: " + topic.id);
      topicIds.add(topic.id);
      totalTopics++;
    }
  }
}

const learning = data.learning;
assert(learning && learning.subjectGuides && learning.moduleGuides && learning.formulas, "Camada pedagógica não carregou.");
assert(Object.keys(learning.subjectGuides).length === data.subjects.length, "Cada matéria precisa de um guia aprofundado.");

let totalModules = 0;
for (const subject of data.subjects) {
  const guide = learning.subjectGuides[subject.id];
  assert(guide && guide.lead && guide.origin && guide.why && guide.how, "Guia da matéria incompleto: " + subject.id);
  assert(guide.core.length >= 4 && guide.method.length >= 4 && guide.applications.length >= 3 && guide.cautions.length >= 3, "Guia da matéria sem profundidade: " + subject.id);
  for (const module of subject.modules) {
    totalModules++;
    const moduleGuide = learning.moduleGuides[subject.id + "|" + module.title];
    assert(moduleGuide && moduleGuide.what && moduleGuide.why && moduleGuide.how && moduleGuide.focus.length >= 3, "Módulo sem explicação: " + subject.id + " / " + module.title);
  }
}

let totalFormulaEntries = 0;
for (const [topicId, formulaList] of Object.entries(learning.formulas)) {
  assert(topicIds.has(topicId), "Fórmula associada a tópico inexistente: " + topicId);
  assert(Array.isArray(formulaList) && formulaList.length > 0, "Pacote de fórmulas vazio: " + topicId);
  for (const formula of formulaList) {
    totalFormulaEntries++;
    assert(formula.name && formula.equation && formula.origin && formula.why, "Fórmula sem origem ou finalidade: " + topicId);
    assert(formula.derivation && formula.derivation.length >= 2, "Fórmula sem dedução: " + topicId + " / " + formula.name);
    assert(formula.symbols && formula.symbols.length >= 2, "Fórmula sem explicação dos símbolos: " + topicId);
    assert(formula.conditions && formula.example && formula.warning, "Fórmula sem condições, exemplo ou alerta: " + topicId);
  }
}

const allLessons = Object.entries(data.lessons);
assert(allLessons.length >= 17, "A quantidade de aulas didáticas publicadas está abaixo da meta desta fase.");

const standardLessonIds = [
  "port-text-tipologias", "lit-colonial", "red-leitura-tema",
  "eng-textos-verbais", "esp-textos-verbais", "fra-textos-verbais",
  "hist-antiguidade", "geo-cartografia", "mat-probabilidade",
  "fis-si", "qui-transformacoes", "bio-procariota-eucariota", "mat-funcao-segundo"
];

for (const [topicId, lesson] of allLessons) {
  const isStandardChapter = standardLessonIds.includes(topicId);
  assert(topicIds.has(topicId), "Aula aponta para tópico inexistente: " + topicId);
  assert(lesson.title && lesson.intro && lesson.simple, "Aula sem título ou introdução: " + topicId);
  assert(Array.isArray(lesson.explanation) && lesson.explanation.length >= 3, "Aula sem explicação suficiente: " + topicId);
  assert(Array.isArray(lesson.examples) && lesson.examples.length >= (isStandardChapter ? 11 : 5), "Quantidade insuficiente de exemplos: " + topicId);
  assert(Array.isArray(lesson.questions) && lesson.questions.length >= (isStandardChapter ? 3 : 5), "Quantidade insuficiente de questões: " + topicId);

  for (const example of lesson.examples) {
    assert(Array.isArray(example) && example.length >= 3 && example[0] && example[1] && example[2], "Exemplo sem situação ou resolução: " + topicId);
  }
  for (const question of lesson.questions) {
    assert(question.q && Array.isArray(question.options), "Questão malformada: " + topicId);
    assert(Number.isInteger(question.correct) && question.correct >= 0 && question.correct < question.options.length, "Gabarito inválido: " + topicId);
    assert(question.why, "Questão sem comentário: " + topicId);
  }
  if (isStandardChapter) {
    assert(lesson.why && lesson.origin && Array.isArray(lesson.howItWorks) && lesson.howItWorks.length >= 4, "Capítulo sem origem, finalidade ou funcionamento: " + topicId);
    assert(lesson.questions.every(question => question.options.length === 5), "Capítulo-modelo precisa de cinco alternativas: " + topicId);
  }
}

const advancedIds = [
  "hist-conjuracoes",
  "hist-revolucoes-inglesa-francesa",
  "geo-geopolitica",
  "mat-funcao-segundo",
  "mat-probabilidade",
  "fis-newton",
  "qui-mol",
  "bio-mendel",
  "port-text-coesao"
];

for (const id of advancedIds) {
  const lesson = data.lessons[id];
  assert(lesson, "Aula avançada ausente: " + id);
  assert(lesson.questions.every(question => question.options.length === 5), "Questões de nível UNEB precisam de cinco alternativas: " + id);
  assert(lesson.questions.every(question => question.whyOptions && question.whyOptions.length === 5), "Aula avançada precisa comentar as cinco alternativas: " + id);
  assert(lesson.levels && lesson.levels.length >= 3, "Progressão por níveis ausente: " + id);
  assert(lesson.examApproach, "Estratégia de prova ausente: " + id);
}

assert(data.books.length === 10, "O Anexo III deve conter dez obras literárias.");
assert(data.exam.first.reduce((sum, item) => sum + (typeof item.count === "number" ? item.count : 0), 0) === 45, "Distribuição do primeiro dia inconsistente.");
assert(data.exam.second.reduce((sum, item) => sum + (typeof item.count === "number" ? item.count : 0), 0) === 40, "Distribuição do segundo dia inconsistente.");

const essay = data.essayWorkshop;
assert(essay && essay.types.length >= 5, "Oficina de tipos textuais incompleta.");
assert(essay.types.some(type => type.id === "dissertativo"), "Formato dissertativo-argumentativo ausente.");
assert(essay.perspectives.length >= 4, "A oficina deve apresentar perspectivas argumentativas distintas.");
assert(essay.introductionAlternatives.length >= 4, "A oficina deve apresentar diferentes formas de introdução.");
assert(essay.lineModel.paragraphs.length === 4, "Modelo de redação deve estar organizado em quatro partes.");
const lineCount = essay.lineModel.paragraphs.reduce((sum, paragraph) => sum + paragraph.lines.length, 0);
assert(lineCount === 22, "Modelo linha por linha deve conter 22 linhas; encontrado: " + lineCount);
assert(essay.examContract.rubric.reduce((sum, item) => sum + item[1], 0) === 10, "Barema de redação deve totalizar 10 pontos.");

assert(data.examResearch.papers.some(paper => paper.year === "2026"), "Provas de 2026 ausentes.");
assert(data.examResearch.papers.some(paper => paper.year === "2025"), "Provas de 2025 ausentes.");
assert(data.examResearch.papers.some(paper => paper.year === "2024"), "Provas de 2024 ausentes.");
assert(data.examResearch.methodNotes.length >= 5, "Análise de padrões das provas anteriores incompleta.");

const appSource = read("assets/js/app.js");
runSyntax(appSource, "app.js");
runSyntax(read("sw.js"), "sw.js");
runSyntax(read("assets/js/advanced.js"), "advanced.js");
runSyntax(read("assets/js/essay-research.js"), "essay-research.js");
runSyntax(read("assets/js/essay-models.js"), "essay-models.js");
runSyntax(read("assets/js/essay-models-extra.js"), "essay-models-extra.js");
runSyntax(read("assets/js/math-render.js"), "math-render.js");
runSyntax(read("assets/js/lesson-standard.js"), "lesson-standard.js");
runSyntax(read("assets/js/learning.js"), "learning.js");

const indexHtml = read("index.html");
assert(indexHtml.indexOf('src="assets/js/data.js"') < indexHtml.indexOf('src="assets/js/advanced.js"'), "advanced.js deve ser carregado depois de data.js.");
assert(indexHtml.indexOf('src="assets/js/advanced.js"') < indexHtml.indexOf('src="assets/js/essay-research.js"'), "essay-research.js deve ser carregado depois de advanced.js.");
assert(indexHtml.indexOf('src="assets/js/essay-research.js"') < indexHtml.indexOf('src="assets/js/lesson-standard.js"'), "lesson-standard.js deve ser carregado depois de essay-research.js.");
assert(indexHtml.indexOf('src="assets/js/essay-research.js"') < indexHtml.indexOf('src="assets/js/essay-models.js"'), "essay-models.js deve ser carregado depois de essay-research.js.");
assert(indexHtml.indexOf('src="assets/js/essay-models.js"') < indexHtml.indexOf('src="assets/js/app.js"'), "app.js deve ser carregado depois de essay-models.js.");
assert(indexHtml.indexOf('src="assets/js/essay-models.js"') < indexHtml.indexOf('src="assets/js/essay-models-extra.js"'), "essay-models-extra.js deve ser carregado depois de essay-models.js.");
assert(indexHtml.indexOf('src="assets/js/essay-models-extra.js"') < indexHtml.indexOf('src="assets/js/app.js"'), "app.js deve ser carregado depois de todos os modelos integrais.");
assert(indexHtml.indexOf('src="assets/js/learning.js"') < indexHtml.indexOf('src="assets/js/math-render.js"'), "math-render.js deve ser carregado depois de learning.js.");
assert(indexHtml.indexOf('src="assets/js/math-render.js"') < indexHtml.indexOf('src="assets/js/app.js"'), "app.js deve ser carregado depois de math-render.js.");
assert(indexHtml.indexOf('src="assets/js/advanced.js"') < indexHtml.indexOf('src="assets/js/lesson-standard.js"'), "lesson-standard.js deve ser carregado depois de advanced.js.");
assert(indexHtml.indexOf('src="assets/js/lesson-standard.js"') < indexHtml.indexOf('src="assets/js/learning.js"'), "learning.js deve ser carregado depois de lesson-standard.js.");
assert(indexHtml.indexOf('src="assets/js/learning.js"') < indexHtml.indexOf('src="assets/js/app.js"'), "app.js deve ser carregado depois de learning.js.");
assert(read("sw.js").includes("./assets/js/lesson-standard.js"), "Service worker não está armazenando lesson-standard.js.");
assert(read("sw.js").includes("./assets/js/learning.js"), "Service worker não está armazenando learning.js.");
assert(read("sw.js").includes("./assets/js/advanced.js"), "Service worker não está armazenando advanced.js.");
assert(read("sw.js").includes("./assets/js/essay-research.js"), "Service worker não está armazenando essay-research.js.");
assert(read("sw.js").includes("./assets/js/essay-models.js"), "Service worker não está armazenando essay-models.js.");
assert(read("sw.js").includes("./assets/js/math-render.js"), "Service worker não está armazenando math-render.js.");
assert(read("sw.js").includes('CACHE_NAME = "uneb-prepara-v10"'), "Cache PWA não foi atualizado para os guias de todos os assuntos.");
assert(read("sw.js").includes("./assets/js/study-books.js"), "Service worker não está armazenando as apostilas por disciplina.");
assert(appSource.includes("function renderTopicCoverageGuide") && appSource.includes("renderTopicCoverageGuide(item)"), "Os assuntos sem aula individual precisam exibir o guia de cobertura.");

console.log("UNEB PREPARA — verificação de integridade");
console.log("Matérias: " + subjectIds.size);
console.log("Tópicos catalogados: " + totalTopics);
console.log("Módulos com guias explicativos: " + totalModules);
console.log("Fórmulas com origem, dedução e símbolos explicados: " + totalFormulaEntries);
console.log("Aulas didáticas publicadas: " + allLessons.length);
console.log("Capítulos-modelo com 11+ exemplos: " + standardLessonIds.length);
console.log("Aulas avançadas no padrão UNEB: " + advancedIds.length);
console.log("Questões avançadas com cinco alternativas e comentários: " + advancedIds.reduce((sum, id) => sum + data.lessons[id].questions.length, 0));
console.log("Obras literárias do Anexo III: " + data.books.length);
console.log("Tipos textuais ensinados: " + essay.types.length);
console.log("Perspectivas argumentativas: " + essay.perspectives.length);
console.log("Modelo de redação comentado linha por linha: " + lineCount + " linhas");
console.log("Provas anteriores indexadas: " + data.examResearch.papers.length);
console.log("Redações reais de nota máxima catalogadas com ficha de análise: " + data.essayLibrary.essays.length);
console.log("Modelos autorais integrais disponíveis dentro do site: " + data.essayModels.length);
console.log("Renderização matemática compacta com frações: OK");
console.log("Sintaxe, ordem de carregamento e estrutura: OK");
