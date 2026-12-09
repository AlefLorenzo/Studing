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

const data = windowObject.UNEB_STUDY_DATA;
assert(data && Array.isArray(data.subjects), "Catálogo de matérias não carregou.");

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

const allLessons = Object.entries(data.lessons);
assert(allLessons.length >= 17, "A quantidade de aulas didáticas publicadas está abaixo da meta desta fase.");

for (const [topicId, lesson] of allLessons) {
  assert(topicIds.has(topicId), "Aula aponta para tópico inexistente: " + topicId);
  assert(lesson.title && lesson.intro && lesson.simple, "Aula sem título ou introdução: " + topicId);
  assert(Array.isArray(lesson.explanation) && lesson.explanation.length >= 3, "Aula sem explicação suficiente: " + topicId);
  assert(Array.isArray(lesson.examples) && lesson.examples.length >= 5, "Aula precisa de cinco exemplos: " + topicId);
  assert(Array.isArray(lesson.questions) && lesson.questions.length >= 5, "Aula precisa de cinco questões: " + topicId);

  for (const question of lesson.questions) {
    assert(question.q && Array.isArray(question.options), "Questão malformada: " + topicId);
    assert(Number.isInteger(question.correct) && question.correct >= 0 && question.correct < question.options.length, "Gabarito inválido: " + topicId);
    assert(question.why, "Questão sem comentário: " + topicId);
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

const indexHtml = read("index.html");
assert(indexHtml.indexOf('src="assets/js/data.js"') < indexHtml.indexOf('src="assets/js/advanced.js"'), "advanced.js deve ser carregado depois de data.js.");
assert(indexHtml.indexOf('src="assets/js/advanced.js"') < indexHtml.indexOf('src="assets/js/app.js"'), "app.js deve ser carregado depois de advanced.js.");
assert(read("sw.js").includes("./assets/js/advanced.js"), "Service worker não está armazenando advanced.js.");

console.log("UNEB PREPARA — verificação de integridade");
console.log("Matérias: " + subjectIds.size);
console.log("Tópicos catalogados: " + totalTopics);
console.log("Aulas didáticas publicadas: " + allLessons.length);
console.log("Aulas avançadas no padrão UNEB: " + advancedIds.length);
console.log("Questões avançadas com cinco alternativas e comentários: " + advancedIds.reduce((sum, id) => sum + data.lessons[id].questions.length, 0));
console.log("Obras literárias do Anexo III: " + data.books.length);
console.log("Tipos textuais ensinados: " + essay.types.length);
console.log("Perspectivas argumentativas: " + essay.perspectives.length);
console.log("Modelo de redação comentado linha por linha: " + lineCount + " linhas");
console.log("Provas anteriores indexadas: " + data.examResearch.papers.length);
console.log("Sintaxe, ordem de carregamento e estrutura: OK");
