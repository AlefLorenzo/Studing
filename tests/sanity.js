const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const context = { window: {} };

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const dataSource = fs.readFileSync(path.join(root, "assets/js/data.js"), "utf8");
vm.runInNewContext(dataSource, context, { filename: "data.js" });
const data = context.window.UNEB_STUDY_DATA;
assert(data && Array.isArray(data.subjects), "Catálogo de matérias não carregou.");

const subjectIds = new Set();
const topicIds = new Set();
let topicCount = 0;
for (const subject of data.subjects) {
  assert(subject.id && subject.name && subject.area, "Matéria sem identificador, nome ou área.");
  assert(!subjectIds.has(subject.id), "Identificador de matéria duplicado: " + subject.id);
  subjectIds.add(subject.id);
  assert(Array.isArray(subject.modules) && subject.modules.length, "Matéria sem módulos: " + subject.name);
  for (const module of subject.modules) {
    assert(module.title && Array.isArray(module.topics), "Módulo malformado em " + subject.name);
    for (const topic of module.topics) {
      assert(topic.id && topic.title, "Tópico sem identificador ou título.");
      assert(!topicIds.has(topic.id), "Identificador de tópico duplicado: " + topic.id);
      topicIds.add(topic.id);
      topicCount++;
    }
  }
}

const lessonIds = Object.keys(data.lessons);
for (const id of lessonIds) {
  assert(topicIds.has(id), "Aula aponta para tópico inexistente: " + id);
  const lesson = data.lessons[id];
  assert(lesson.title && lesson.intro && lesson.simple, "Aula sem título ou introdução: " + id);
  assert(Array.isArray(lesson.explanation) && lesson.explanation.length >= 2, "Aula sem explicações: " + id);
  assert(Array.isArray(lesson.examples) && lesson.examples.length >= 5, "Aula precisa de pelo menos cinco exemplos: " + id);
  assert(Array.isArray(lesson.questions) && lesson.questions.length >= 5, "Aula precisa de pelo menos cinco questões: " + id);
  for (const question of lesson.questions) {
    assert(question.q && Array.isArray(question.options) && question.options.length >= 3, "Questão malformada em " + id);
    assert(Number.isInteger(question.correct) && question.correct >= 0 && question.correct < question.options.length, "Gabarito inválido em " + id);
    assert(question.why, "Questão sem comentário em " + id);
  }
}

assert(data.books.length === 10, "O Anexo III deve conter dez obras literárias.");
assert(data.exam.first.length === 4 && data.exam.second.length === 2, "Estrutura de provas incompleta.");

const appSource = fs.readFileSync(path.join(root, "assets/js/app.js"), "utf8");
new Function(appSource);

console.log("Verificação concluída.");
console.log("Matérias: " + subjectIds.size);
console.log("Tópicos catalogados: " + topicCount);
console.log("Aulas didáticas com exemplos e avaliações: " + lessonIds.length);
console.log("Obras literárias do Anexo III: " + data.books.length);
console.log("Sintaxe do app.js: OK");
