(function () {
  "use strict";

  const DATA = window.UNEB_STUDY_DATA;
  const LEARNING = DATA.learning || { subjectGuides: {}, moduleGuides: {}, formulas: {}, formulaRefs: {} };
  const STORAGE_KEY = "uneb-prepara-progress-v1";
  const app = document.getElementById("app");
  const breadcrumb = document.getElementById("breadcrumb");
  const searchInput = document.getElementById("globalSearch");
  const toast = document.getElementById("toast");
  const sidebar = document.getElementById("sidebar");

  let view = "home";
  let selectedSubject = null;
  let selectedTopic = null;
  let quiz = null;
  let searchTerm = "";
  let activeFilter = "Todas";
  let toastTimer = null;
  let selectedEssayFormat = "dissertativo";
  let selectedEssayPerspective = "educacional";

  const defaultState = {
    version: 1,
    progress: {},
    favorites: [],
    attempts: [],
    bookStatus: {},
    essayDrafts: [],
    language: "ingles",
    targetScore: 80,
    lastOpened: null,
    settings: { compact: false }
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return structuredCloneSafe(defaultState);
      return {
        ...structuredCloneSafe(defaultState),
        ...saved,
        progress: saved.progress || {},
        favorites: Array.isArray(saved.favorites) ? saved.favorites : [],
        attempts: Array.isArray(saved.attempts) ? saved.attempts : [],
        bookStatus: saved.bookStatus || {},
        essayDrafts: Array.isArray(saved.essayDrafts) ? saved.essayDrafts : []
      };
    } catch (error) {
      console.warn("Não foi possível ler o progresso salvo.", error);
      return structuredCloneSafe(defaultState);
    }
  }

  function structuredCloneSafe(value) {
    return JSON.parse(JSON.stringify(value));
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      showToast("Não foi possível salvar. Verifique o espaço de armazenamento do navegador.");
      console.error(error);
    }
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function attr(value) { return escapeHtml(value); }

  function allTopics() {
    return DATA.subjects.flatMap(subject => subject.modules.flatMap(module =>
      module.topics.map(topic => ({ ...topic, subject, module }))
    ));
  }

  function findSubject(id) {
    return DATA.subjects.find(subject => subject.id === id);
  }

  function findTopic(id) {
    return allTopics().find(item => item.id === id);
  }

  function subjectStats(subject) {
    const topics = subject.modules.flatMap(module => module.topics);
    const completed = topics.filter(topic => state.progress[topic.id]?.completed).length;
    const started = topics.filter(topic => state.progress[topic.id]?.started).length;
    const scores = topics.map(topic => state.progress[topic.id]?.bestScore).filter(score => Number.isFinite(score));
    return {
      total: topics.length,
      completed,
      started,
      percent: topics.length ? Math.round((completed / topics.length) * 100) : 0,
      average: scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : null
    };
  }

  function overallStats() {
    const topics = allTopics();
    const completed = topics.filter(topic => state.progress[topic.id]?.completed).length;
    const started = topics.filter(topic => state.progress[topic.id]?.started).length;
    const ready = topics.filter(topic => !!DATA.lessons[topic.id]).length;
    const attempts = state.attempts.length;
    const scores = state.attempts.map(item => item.score);
    const average = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    return { total: topics.length, completed, started, ready, attempts, average };
  }

  function subjectIcon(subject) {
    return '<span class="subject-icon" aria-hidden="true">' + escapeHtml(subject.icon || "•") + "</span>";
  }

  function subjectCard(subject) {
    const stats = subjectStats(subject);
    const badge = stats.percent === 100 ? "Concluída" : stats.started ? "Em andamento" : "Começar";
    return '<button class="subject-card" data-action="open-subject" data-id="' + attr(subject.id) + '">' +
      '<div class="subject-card-top">' + subjectIcon(subject) +
      '<span class="subject-area">' + escapeHtml(subject.area) + "</span></div>" +
      "<h3>" + escapeHtml(subject.name) + "</h3>" +
      "<p>" + escapeHtml(subject.description) + "</p>" +
      '<div class="progress-line"><span style="width:' + stats.percent + '%"></span></div>' +
      '<div class="progress-meta"><span>' + stats.completed + " de " + stats.total + " assuntos dominados</span><strong>" + badge + "</strong></div>" +
      "</button>";
  }

  function setView(nextView) {
    view = nextView;
    quiz = null;
    selectedTopic = null;
    selectedSubject = null;
    searchTerm = "";
    if (searchInput) searchInput.value = "";
    sidebar.classList.remove("open");
    updateNav();
    render();
  }

  function updateNav() {
    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.toggle("active", button.dataset.view === view ||
        (view === "subject" && button.dataset.view === "subjects") ||
        (view === "topic" && button.dataset.view === "subjects"));
    });
  }

  function setBreadcrumb(text) {
    if (breadcrumb) breadcrumb.textContent = text;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
  }

  function markStarted(topicId) {
    const current = state.progress[topicId] || {};
    state.progress[topicId] = { ...current, started: true, lastOpened: new Date().toISOString() };
    state.lastOpened = topicId;
    saveState();
  }

  function markStudied(topicId) {
    const current = state.progress[topicId] || {};
    state.progress[topicId] = { ...current, started: true, studied: true, lastStudied: new Date().toISOString() };
    saveState();
    showToast("Estudo registrado. Faça a avaliação quando ela estiver disponível.");
    render();
  }

  function toggleFavorite(topicId) {
    if (state.favorites.includes(topicId)) {
      state.favorites = state.favorites.filter(id => id !== topicId);
      showToast("Assunto removido dos favoritos.");
    } else {
      state.favorites.push(topicId);
      showToast("Assunto salvo nos favoritos.");
    }
    saveState();
    render();
  }

  function render() {
    updateNav();
    if (view === "home") renderHome();
    else if (view === "subjects") renderSubjects();
    else if (view === "subject") renderSubject();
    else if (view === "topic") renderTopic();
    else if (view === "quiz") renderQuiz();
    else if (view === "assessments") renderAssessments();
    else if (view === "revision") renderRevision();
    else if (view === "library") renderLibrary();
    else if (view === "essay") renderEssay();
    else if (view === "performance") renderPerformance();
    else if (view === "settings") renderSettings();
    else if (view === "search") renderSearch();
    else renderHome();
  }

  function renderHome() {
    const stats = overallStats();
    const recent = state.lastOpened ? findTopic(state.lastOpened) : null;
    const nextTopic = recent || allTopics().find(item => !state.progress[item.id]?.completed);
    setBreadcrumb("Início / Painel de estudos");
    const firstSubjects = DATA.subjects.slice(0, 6);
    app.innerHTML =
      '<section class="hero"><div><div class="eyebrow">Sua jornada começa aqui</div>' +
      "<h1>Aprenda com calma.<br>Avance com confiança.</h1>" +
      "<p>Estude os conteúdos do Vestibular UNEB 2027 em uma trilha organizada: do primeiro conceito aos exercícios de revisão. Seu progresso fica salvo neste navegador.</p>" +
      '<button class="button" data-action="' + (nextTopic ? "open-topic" : "open-subjects") + '" data-id="' + (nextTopic ? attr(nextTopic.id) : "") + '">' +
      (recent ? "Continuar de onde parei" : "Começar a estudar") + " →</button></div>" +
      '<div class="hero-side"><div class="hero-stat"><strong>' + stats.total + '</strong><span>assuntos no programa catalogado</span></div>' +
      '<div class="hero-stat"><strong>' + stats.ready + '</strong><span>aulas didáticas já incluídas nesta versão</span></div></div></section>' +
      '<section class="stats-grid">' +
      statCard("Assuntos dominados", stats.completed + " / " + stats.total, "Conclua aulas e avaliações", "✓") +
      statCard("Em andamento", stats.started, "Assuntos que você já iniciou", "↗") +
      statCard("Avaliações feitas", stats.attempts, "Tentativas registradas", "✎") +
      statCard("Média das provas", stats.average === null ? "—" : stats.average + "%", "Considera suas avaliações realizadas", "∑") +
      "</section>" +
      '<div class="section-title"><div><h2>Continue sua preparação</h2><p>Escolha uma matéria para abrir os módulos e assuntos.</p></div><button class="text-link" data-view="subjects">Ver todas as matérias →</button></div>' +
      '<section class="subject-grid">' + firstSubjects.map(subjectCard).join("") + "</section>" +
      '<div class="grid-2" style="margin-top:20px">' +
      '<section class="panel"><div class="panel-header"><h3>Última atividade</h3><span class="pill">Seu histórico</span></div>' +
      (recent ? '<div class="activity-item"><span class="activity-dot"></span><div><strong>' + escapeHtml(recent.title) + '</strong><span>' + escapeHtml(recent.subject.name) + ' · último assunto aberto</span></div></div>' :
      '<div class="empty-state">Seu histórico aparecerá aqui quando você abrir uma aula.</div>') +
      '<div style="margin-top:13px"><button class="button secondary small" data-view="revision">Abrir minha revisão</button></div></section>' +
      '<section class="panel"><div class="panel-header"><h3>Formato das provas</h3><span class="pill">Edital 2027</span></div>' +
      '<div class="activity-list"><div class="activity-item"><span class="activity-dot"></span><div><strong>13/12/2026 · Primeiro dia</strong><span>Português/Literatura, língua estrangeira, Ciências Humanas e Redação · 4h30</span></div></div>' +
      '<div class="activity-item"><span class="activity-dot"></span><div><strong>14/12/2026 · Segundo dia</strong><span>Matemática e Ciências da Natureza · 4h</span></div></div></div>' +
      '<p style="font-size:10px;margin:12px 0 0">A distribuição oficial é por áreas integradas. Consulte o edital e os comunicados da UNEB.</p></section></div>' +
      '<section class="panel study-method-panel" style="margin-top:20px"><div class="panel-header"><div><h3>' + escapeHtml(DATA.studyMethod.title) + '</h3><p>Um ciclo prático para transformar leitura em conhecimento que você consegue recuperar e aplicar.</p></div><span class="pill ready">Aprendizagem ativa</span></div>' +
      '<div class="study-cycle-grid">' + DATA.studyMethod.cycles.map((step, index) => '<article class="study-cycle-card"><span class="study-cycle-number">' + String(index + 1).padStart(2, "0") + '</span><strong>' + escapeHtml(step[0]) + '</strong><p>' + escapeHtml(step[1]) + '</p></article>').join("") + '</div>' +
      '<div class="section-title"><div><h3>Como diagnosticar seus erros</h3><p>Classifique o motivo do erro antes de simplesmente refazer a questão.</p></div></div>' +
      '<div class="error-diagnosis-grid">' + DATA.studyMethod.errorTypes.map(item => '<div class="error-diagnosis-card"><strong>' + escapeHtml(item[0]) + '</strong><span>' + escapeHtml(item[1]) + '</span></div>').join("") + '</div></section>' +
      '<div class="footer-note">Plataforma independente de estudos. Não é mantida pela UNEB.</div>';
  }

  function statCard(label, value, note, icon) {
    return '<div class="stat-card"><div class="stat-top"><span>' + label + '</span><span class="stat-icon">' + icon + '</span></div>' +
      '<div class="stat-value">' + value + '</div><div class="stat-note">' + note + "</div></div>";
  }

  function renderSubjects() {
    setBreadcrumb("Início / Matérias");
    const groups = ["Todas", "Linguagens", "Ciências Humanas", "Matemática", "Ciências da Natureza"];
    const filtered = DATA.subjects.filter(subject => activeFilter === "Todas" || subject.area === activeFilter);
    app.innerHTML =
      '<div class="page-heading"><div><div class="eyebrow">Trilha completa</div><h1>Matérias e assuntos</h1><p class="subheading">Abra uma disciplina para percorrer os módulos e encontrar cada tópico previsto no programa.</p></div>' +
      '<span class="pill ready">' + DATA.subjects.length + " matérias/trilhas</span></div>" +
      '<div class="filter-row">' + groups.map(group => '<button class="filter-chip ' + (group === activeFilter ? "active" : "") + '" data-action="filter-area" data-area="' + attr(group) + '">' + group + "</button>").join("") + "</div>" +
      '<div class="subject-grid">' + filtered.map(subjectCard).join("") + "</div>" +
      '<p class="footer-note">Inglês, Espanhol e Francês aparecem como trilhas alternativas. Estude a opção indicada na sua inscrição.</p>';
  }

  function renderSubjectLearning(subject) {
    const guide = LEARNING.subjectGuides[subject.id];
    if (!guide) return '<div class="source-note">Guia aprofundado desta matéria em preparação.</div>';
    const formulaEntries = Object.entries(LEARNING.formulas).flatMap(([topicId, list]) => {
      const item = findTopic(topicId);
      return item && item.subject.id === subject.id ? list.map(formula => ({ topic: item, formula })) : [];
    });
    return '<section class="panel subject-knowledge-panel">' +
      '<div class="subject-knowledge-lead"><div class="eyebrow">Entenda a matéria antes de decorar</div><h2>O que esta área estuda?</h2><p>' + escapeHtml(guide.lead) + '</p></div>' +
      '<div class="subject-knowledge-grid">' +
      '<article class="knowledge-block"><span class="knowledge-icon">⌛</span><h3>Origem e desenvolvimento</h3><p>' + escapeHtml(guide.origin) + '</p></article>' +
      '<article class="knowledge-block"><span class="knowledge-icon">◎</span><h3>Por que este conhecimento foi desenvolvido?</h3><p>' + escapeHtml(guide.why) + '</p></article>' +
      '<article class="knowledge-block"><span class="knowledge-icon">↗</span><h3>Como funciona</h3><p>' + escapeHtml(guide.how) + '</p></article>' +
      '</div>' +
      '<div class="section-title"><div><h3>Conceitos que estruturam a matéria</h3><p>Entenda as ideias centrais e como elas se relacionam.</p></div></div>' +
      '<div class="knowledge-concept-grid">' + guide.core.map((item, index) =>
        '<article class="knowledge-concept"><span class="knowledge-index">' + String(index + 1).padStart(2, "0") + '</span><div><strong>' + escapeHtml(item[0]) + '</strong><p>' + escapeHtml(item[1]) + '</p></div></article>'
      ).join("") + '</div>' +
      '<div class="knowledge-two-columns"><div><h3>Como estudar esta matéria</h3><ol>' + guide.method.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</ol></div>' +
      '<div><h3>Onde esse conhecimento aparece</h3><ul>' + guide.applications.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</ul></div></div>' +
      '<details class="knowledge-cautions"><summary>Erros de interpretação que você deve evitar</summary><ul>' + guide.cautions.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</ul></details>' +
      (formulaEntries.length ? '<div class="section-title"><div><h3>Fórmulas e relações desta matéria</h3><p>Abra o assunto para aprender de onde vem cada expressão, o que significa cada símbolo e quando usar.</p></div><span class="pill ready">' + formulaEntries.length + ' relações</span></div>' +
        '<div class="formula-index-grid">' + formulaEntries.map(entry =>
          '<button class="formula-index-card" data-action="open-topic" data-id="' + attr(entry.topic.id) + '"><span>' + escapeHtml(entry.topic.title) + '</span><strong>' + escapeHtml(entry.formula.equation) + '</strong><small>Ver origem e dedução →</small></button>'
        ).join("") + '</div>' : '') +
      '</section>';
  }

  function renderModuleLearning(subject, module) {
    const key = subject.id + "|" + module.title;
    const guide = LEARNING.moduleGuides[key];
    const subjectGuide = LEARNING.subjectGuides[subject.id];
    const fallback = {
      what: "Este módulo reúne os seguintes tópicos: " + module.topics.map(topic => topic.title).join("; ") + ". A sequência foi organizada para que você estude as partes do conteúdo programático dentro de uma mesma unidade.",
      why: "O módulo contribui para compreender " + subject.name + " como uma área de conhecimento. " + (subjectGuide ? subjectGuide.why : ""),
      how: subjectGuide ? subjectGuide.method.slice(0, 3).join(" ") : "Defina os conceitos, analise exemplos, estabeleça relações entre os tópicos e depois aplique o conhecimento em questões.",
      focus: module.topics.slice(0, 5).map(topic => topic.title)
    };
    const content = guide || fallback;
    return '<details class="module-explainer"><summary><span>Entenda este módulo</span><small>O que estuda · por que importa · como aprender</small></summary>' +
      '<div class="module-explainer-content"><div><strong>O que você vai estudar</strong><p>' + escapeHtml(content.what) + '</p></div>' +
      '<div><strong>Por que esse conjunto de conteúdos importa</strong><p>' + escapeHtml(content.why) + '</p></div>' +
      '<div><strong>Como compreender e aplicar</strong><p>' + escapeHtml(content.how) + '</p></div>' +
      '<div><strong>Focos de aprendizagem</strong><div class="topic-meta">' + content.focus.map(item => '<span class="pill">' + escapeHtml(item) + '</span>').join("") + '</div></div></div></details>';
  }

  function renderFormulaGuides(topicId) {
    const formulas = LEARNING.formulas[topicId] || [];
    if (!formulas.length) return "";
    const refs = LEARNING.formulaRefs[topicId] || [];
    return '<section class="panel formula-origin-panel"><div class="eyebrow">Matemática por trás da fórmula</div><h2>De onde vem e como se constrói</h2>' +
      '<p class="formula-intro">Não memorize a expressão isoladamente. Entenda o problema que ela resolve, as ideias que a sustentam e as condições em que pode ser usada.</p>' +
      formulas.map((formula, formulaIndex) =>
        '<article class="formula-lesson"><div class="formula-lesson-head"><span class="pill">Relação ' + (formulaIndex + 1) + '</span><h3>' + escapeHtml(formula.name) + '</h3></div>' +
        '<div class="formula-equation"><span>Expressão</span><code>' + escapeHtml(formula.equation) + '</code></div>' +
        '<div class="formula-context-grid"><div><strong>Origem e desenvolvimento</strong><p>' + escapeHtml(formula.origin) + '</p></div>' +
        '<div><strong>Por que precisamos dela?</strong><p>' + escapeHtml(formula.why) + '</p></div></div>' +
        '<div class="formula-derivation"><strong>Construção passo a passo</strong><ol>' + formula.derivation.map(step => '<li>' + escapeHtml(step) + '</li>').join("") + '</ol></div>' +
        '<div class="formula-symbols"><strong>O que significa cada símbolo?</strong>' +
        formula.symbols.map(symbol => '<div><code>' + escapeHtml(symbol[0]) + '</code><span>' + escapeHtml(symbol[1]) + '</span></div>').join("") + '</div>' +
        '<div class="formula-practice-grid"><div><strong>Quando usar</strong><p>' + escapeHtml(formula.conditions) + '</p></div><div><strong>Exemplo</strong><p>' + escapeHtml(formula.example) + '</p></div></div>' +
        '<div class="formula-warning"><strong>Erro comum:</strong> ' + escapeHtml(formula.warning) + '</div></article>'
      ).join("") +
      (refs.length ? '<div class="formula-sources"><strong>Leitura de apoio</strong>' + refs.map((url, index) => '<a href="' + attr(url) + '" target="_blank" rel="noopener">Fonte de referência ' + (index + 1) + ' ↗</a>').join("") + '</div>' : '') +
      '</section>';
  }

  function renderTopicLearning(item) {
    const guide = LEARNING.subjectGuides[item.subject.id];
    const key = item.subject.id + "|" + item.module.title;
    const moduleGuide = LEARNING.moduleGuides[key];
    const moduleContent = moduleGuide || {
      what: "Este tópico faz parte do módulo “" + item.module.title + "”. Para compreendê-lo, identifique sua definição, os elementos que o compõem, as relações com os demais tópicos do módulo e os exemplos em que aparece.",
      why: "O assunto amplia a compreensão de " + item.subject.name + " e integra o conteúdo programático do vestibular. " + (guide ? guide.why : ""),
      how: guide ? guide.method.slice(0, 3).join(" ") : "Comece pela definição, identifique os elementos do processo e use exemplos para verificar se compreendeu a relação.",
      focus: item.module.topics.map(topic => topic.title)
    };
    const formulaHtml = renderFormulaGuides(item.id);
    return '<section class="panel topic-context-panel"><div class="eyebrow">Contexto, conceito e aplicação</div><h2>Antes de começar: entenda o lugar deste assunto</h2>' +
      (guide ? '<p class="topic-subject-lead">' + escapeHtml(guide.lead) + '</p><div class="topic-context-grid"><div><strong>Como esse campo se desenvolveu</strong><p>' + escapeHtml(guide.origin) + '</p></div><div><strong>Para que serve esse conhecimento</strong><p>' + escapeHtml(guide.why) + '</p></div></div>' : '') +
      '<div class="module-topic-context"><div><strong>O que estudar em “' + escapeHtml(item.module.title) + '”</strong><p>' + escapeHtml(moduleContent.what) + '</p></div>' +
      '<div><strong>Por que este conteúdo importa</strong><p>' + escapeHtml(moduleContent.why) + '</p></div>' +
      '<div><strong>Como funciona e como raciocinar</strong><p>' + escapeHtml(moduleContent.how) + '</p></div>' +
      '<div><strong>Conceitos relacionados</strong><div class="topic-meta">' + moduleContent.focus.map(name => '<span class="pill">' + escapeHtml(name) + '</span>').join("") + '</div></div></div>' +
      '<div class="topic-thinking-check"><strong>Ao terminar este assunto, confira se consegue:</strong><ol>' +
      '<li>Explicar com suas palavras o que significa “' + escapeHtml(item.title) + '”.</li>' +
      '<li>Descrever como o conceito ou processo funciona, sem depender de decorar uma frase.</li>' +
      '<li>Relacionar o assunto a pelo menos um tópico do mesmo módulo.</li>' +
      '<li>Interpretar um exemplo novo e justificar sua resposta com conceitos ou evidências.</li>' +
      '</ol></div></section>' + formulaHtml;
  }

  function renderSubject() {
    const subject = findSubject(selectedSubject);
    if (!subject) { setView("subjects"); return; }
    const stats = subjectStats(subject);
    setBreadcrumb("Matérias / " + subject.name);
    app.innerHTML =
      '<div class="page-heading"><div><div class="eyebrow">' + escapeHtml(subject.area) + '</div><h1>' + escapeHtml(subject.name) + '</h1><p class="subheading">' + escapeHtml(subject.description) + '</p></div>' +
      '<button class="button secondary" data-view="subjects">← Todas as matérias</button></div>' +
      '<div class="subject-intro">' + subjectIcon(subject) + '<div style="flex:1"><h2>' + stats.completed + " de " + stats.total + " assuntos dominados</h2><p>Seu progresso nesta matéria é " + stats.percent + "%. Abra qualquer tópico para estudar, revisar e praticar.</p>" +
      '<div class="progress-line" style="margin-top:11px"><span style="width:' + stats.percent + '%"></span></div></div></div>' +
      renderSubjectLearning(subject) +
      subject.modules.map((module, index) => {
        const done = module.topics.filter(topic => state.progress[topic.id]?.completed).length;
        return '<section class="module-card"><div class="module-heading"><h3>' + escapeHtml(module.title) + '</h3><span>' + done + " / " + module.topics.length + " assuntos dominados</span></div>" +
          renderModuleLearning(subject, module) +
          '<div class="topic-list">' + module.topics.map(topic => topicRow(topic, subject)).join("") + "</div></section>";
      }).join("") +
      '<div class="source-note">O nome dos módulos segue a organização do conteúdo programático. A divisão em aulas e níveis é didática e não altera o texto do edital.</div>';
  }

  function topicRow(topic, subject) {
    const progress = state.progress[topic.id] || {};
    const lessonReady = !!DATA.lessons[topic.id];
    return '<div class="topic-row"><span class="topic-check ' + (progress.completed ? "done" : "") + '">' + (progress.completed ? "✓" : "·") + "</span>" +
      '<div class="topic-copy"><strong>' + escapeHtml(topic.title) + '</strong><span>' + (lessonReady ? "Aula didática e avaliação disponíveis" : "Tópico do edital · roteiro e recursos externos") + "</span></div>" +
      '<span class="pill ' + (lessonReady ? "ready" : progress.started ? "progress" : "") + '">' + (lessonReady ? "Aula" : progress.started ? "Em estudo" : "Edital") + "</span>" +
      '<button class="button outline small" data-action="open-topic" data-id="' + attr(topic.id) + '">Abrir →</button></div>';
  }

  function renderTopic() {
    const item = findTopic(selectedTopic);
    if (!item) { setView("subjects"); return; }
    markStarted(item.id);
    const lesson = DATA.lessons[item.id];
    const progress = state.progress[item.id] || {};
    const fav = state.favorites.includes(item.id);
    const youtubeQuery = encodeURIComponent(item.subject.name + " " + item.title + " aula vestibular");
    setBreadcrumb(item.subject.name + " / " + item.title);
    if (!lesson) {
      app.innerHTML = topicHeader(item, fav, progress) +
        '<div class="lesson-layout"><div class="lesson-content">' +
        renderTopicLearning(item) +
        '<section class="panel lesson-section"><div class="eyebrow">Aprofundamento específico</div><h2>Como transformar o roteiro em domínio do assunto</h2>' +
        '<p>' + escapeHtml(item.summary || "Este tópico está listado no conteúdo programático do Vestibular UNEB 2027. Use o roteiro abaixo para organizar sua leitura e aprofundar o tema com materiais complementares.") + '</p>' +
        '<div class="source-note"><strong>Transparência do conteúdo:</strong> este tópico já está catalogado, mas a aula autoral completa e sua prova comentada ainda estão em preparação. Não exibiremos um teste genérico como se ele avaliasse este conteúdo.</div></section>' +
        '<section class="panel lesson-section"><h2>Roteiro para estudar este assunto</h2><ol><li>Identifique os conceitos e termos centrais do tema.</li><li>Faça uma primeira leitura para compreender a ideia geral.</li><li>Registre definições, relações de causa e consequência, fórmulas ou exemplos.</li><li>Resolva exercícios em material complementar e anote as dúvidas.</li><li>Volte a este assunto para revisar quando a aula e a avaliação forem publicadas.</li></ol></section>' +
        '<section class="panel lesson-section"><h2>Materiais para continuar</h2><p>As buscas abaixo abrem resultados relacionados ao assunto. Confira o conteúdo, o nível e a credibilidade do material antes de estudar.</p>' +
        resourceCards(item.subject.name, item.title, youtubeQuery) + '</section>' +
        '<section class="panel lesson-section"><h2>Registro de estudo</h2><p>Você pode registrar que percorreu o roteiro e estudou o assunto em uma fonte complementar. Isso não significa que o tópico foi dominado em uma avaliação.</p>' +
        '<button class="button success" data-action="mark-studied" data-id="' + attr(item.id) + '">' + (progress.studied ? "Atualizar registro de estudo" : "Marcar roteiro como estudado") + "</button></section></div>" +
        '<aside class="lesson-aside"><div class="panel"><h3>Seu progresso</h3><p style="font-size:11px">' + (progress.completed ? "Tópico dominado em avaliação." : progress.studied ? "Roteiro estudado; avaliação ainda não disponível." : "Você iniciou este assunto.") + '</p>' +
        (progress.bestScore !== undefined ? '<div class="pill ready">Melhor nota: ' + progress.bestScore + '%</div>' : '<div class="pill">Sem avaliação registrada</div>') +
        '</div><div class="panel"><h3>Atalhos</h3><a href="#" data-action="open-subject" data-id="' + attr(item.subject.id) + '">← Voltar à matéria</a><a href="https://editais.uneb.br/edital_082_2026" target="_blank" rel="noopener">Consultar edital oficial ↗</a></div></aside></div>';
      return;
    }

    app.innerHTML = topicHeader(item, fav, progress) +
      '<div class="lesson-layout"><div class="lesson-content">' +
      '<section class="panel lesson-section"><div class="eyebrow">Comece pelo básico</div><h2>O que você vai aprender</h2><p>' + escapeHtml(lesson.intro) + '</p>' +
      '<div class="source-note"><strong>Explicando de forma simples:</strong> ' + escapeHtml(lesson.simple) + '</div></section>' +
      renderTopicLearning(item) +
      (lesson.goals ? '<section class="panel lesson-section"><div class="eyebrow">Roteiro da aula</div><h2>O que você deverá aprender</h2><ul>' + lesson.goals.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</ul></section>' : '') +
      (lesson.prerequisites ? '<section class="panel lesson-section"><h2>Antes de começar</h2><ul>' + lesson.prerequisites.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</ul></section>' : '') +
      (lesson.why ? '<section class="panel lesson-section"><div class="eyebrow">Sentido e aplicação</div><h2>Por que esse conhecimento foi desenvolvido?</h2><p>' + escapeHtml(lesson.why) + '</p></section>' : '') +
      (lesson.origin ? '<section class="panel lesson-section"><div class="eyebrow">Contexto histórico</div><h2>Origem e desenvolvimento do conhecimento</h2><p>' + escapeHtml(lesson.origin) + '</p></section>' : '') +
      (lesson.howItWorks ? '<section class="panel lesson-section"><div class="eyebrow">Funcionamento</div><h2>Como isso funciona</h2><div class="explain-grid">' + lesson.howItWorks.map(pair => '<div class="explain-card"><strong>' + escapeHtml(pair[0]) + '</strong><p>' + escapeHtml(pair[1]) + '</p></div>').join("") + '</div></section>' : '') +
      (lesson.formulas ? '<section class="panel lesson-section"><div class="eyebrow">Relações matemáticas</div><h2>Fórmulas, significado e construção</h2>' + lesson.formulas.map(formula => '<div class="example-card"><strong>' + escapeHtml(formula.name) + '</strong><p><b>Expressão:</b> <code>' + escapeHtml(formula.expression) + '</code></p><p>' + escapeHtml(formula.meaning) + '</p><p class="example-step"><b>De onde vem:</b> ' + escapeHtml(formula.derivation) + '</p></div>').join("") + '</section>' : '') +
      (lesson.formulaDerivation ? '<section class="panel lesson-section"><div class="eyebrow">Demonstração</div><h2>Como a fórmula é deduzida</h2><p>' + escapeHtml(lesson.formulaDerivation) + '</p></section>' : '') +
      (lesson.levels ? '<section class="panel lesson-section deep-dive"><div class="eyebrow">Progressão de aprendizagem</div><h2>Do fundamento ao nível vestibular</h2><div class="explain-grid">' +
        lesson.levels.map(level => '<div class="explain-card"><span class="pill">' + escapeHtml(level[0]) + '</span><p>' + escapeHtml(level[1]) + '</p></div>').join("") +
        '</div></section>' : '') +
      (lesson.examApproach ? '<section class="panel lesson-section exam-insight"><div class="eyebrow">Como a UNEB pode cobrar</div><h2>Estratégia de resolução</h2><p>' + escapeHtml(lesson.examApproach) + '</p>' +
        (lesson.connections ? '<div class="topic-meta">' + lesson.connections.map(item => '<span class="pill">' + escapeHtml(item) + '</span>').join("") + '</div>' : '') +
        '</section>' : '') +
      '<section class="panel lesson-section"><h2>Entenda os conceitos</h2><div class="explain-grid">' +
      lesson.explanation.map(pair => '<div class="explain-card"><strong>' + escapeHtml(pair[0]) + '</strong><p>' + escapeHtml(pair[1]) + "</p></div>").join("") +
      "</div></section>" +
      '<section class="panel lesson-section"><div class="eyebrow">Aprender fazendo</div><h2>Exemplos resolvidos (' + lesson.examples.length + ')</h2><p>Leia cada situação e acompanhe o raciocínio até a conclusão.</p>' +
      lesson.examples.map((example, i) => '<div class="example-card"><strong>Exemplo ' + (i + 1) + " — " + escapeHtml(example[0]) + '</strong><p><b>Situação:</b> ' + escapeHtml(example[1]) + '</p><p class="example-step"><b>Resolução:</b> ' + escapeHtml(example[2]) + "</p></div>").join("") +
      "</section>" +
      (lesson.sources ? '<section class="panel lesson-section"><h2>Fontes para aprofundamento</h2><div class="resource-grid">' + lesson.sources.map(source => '<div class="resource-card"><strong>' + escapeHtml(source[0]) + '</strong><a href="' + attr(source[1]) + '" target="_blank" rel="noopener">Consultar fonte ↗</a></div>').join("") + '</div></section>' : '') +
      '<section class="panel lesson-section"><h2>Erros comuns</h2><ul>' + lesson.mistakes.map(mistake => "<li>" + escapeHtml(mistake) + "</li>").join("") + "</ul></section>" +
      '<section class="panel lesson-section"><h2>Resumo para revisar</h2><ul>' + lesson.summary.map(point => "<li>" + escapeHtml(point) + "</li>").join("") + "</ul></section>" +
      '<section class="panel lesson-section"><h2>Flashcards</h2><p>Toque em um cartão para revelar a resposta.</p><div class="explain-grid">' +
      lesson.flashcards.map((card, i) => '<button class="explain-card flashcard" data-action="flip-card" data-index="' + i + '" data-id="' + attr(item.id) + '" style="text-align:left;background:#fff"><strong>' + escapeHtml(card[0]) + '</strong><p class="flash-answer" hidden>' + escapeHtml(card[1]) + '</p><span style="font-size:10px;color:#718396">Mostrar resposta ↗</span></button>').join("") +
      "</div></section>" +
      '<section class="panel lesson-section"><div class="eyebrow">Avaliação do assunto</div><h2>Teste o que você aprendeu</h2><p>Responda às questões autorais e veja a correção comentada. ' + (lesson.questions.every(question => question.options.length === 5) ? 'Banco com cinco alternativas (A–E), inspirado na estrutura objetiva da UNEB.' : 'Pré-teste introdutório. A avaliação de aprofundamento será identificada separadamente.') + ' Meta recomendada: ' + state.targetScore + '%.</p>' +
      '<button class="button success" data-action="start-quiz" data-id="' + attr(item.id) + '">Iniciar avaliação · ' + lesson.questions.length + " questões</button></section>" +
      '<div class="source-note">Aula didática autoral elaborada para revisão. As questões desta página são autorais e não devem ser confundidas com questões oficiais da UNEB.</div>' +
      '</div><aside class="lesson-aside"><div class="panel"><h3>Seu progresso</h3><div class="pill ' + (progress.completed ? "ready" : "progress") + '">' + (progress.completed ? "Assunto dominado" : progress.studied ? "Estudado" : "Em andamento") + '</div>' +
      (progress.bestScore !== undefined ? '<p style="font-size:11px;margin:12px 0 3px">Melhor resultado</p><strong style="font-size:25px">' + progress.bestScore + '%</strong>' : '<p style="font-size:11px;margin-top:10px">Ainda não há nota registrada.</p>') +
      '<div style="margin-top:14px"><button class="button secondary small" data-action="mark-studied" data-id="' + attr(item.id) + '">Registrar revisão</button></div></div>' +
      '<div class="panel"><h3>Tempo sugerido</h3><div style="font-size:20px;font-weight:800">' + escapeHtml(lesson.time) + '</div><span style="font-size:10px;color:var(--muted)">Ritmo de estudo sugerido</span></div>' +
      '<div class="panel"><h3>Atalhos</h3><a href="#" data-action="open-subject" data-id="' + attr(item.subject.id) + '">← Voltar à matéria</a><a href="https://www.youtube.com/results?search_query=' + youtubeQuery + '" target="_blank" rel="noopener">Buscar videoaula ↗</a></div></aside></div>';
  }

  function topicHeader(item, fav, progress) {
    return '<div class="page-heading"><div><div class="eyebrow">' + escapeHtml(item.subject.name) + ' / ' + escapeHtml(item.module.title) + '</div><h1>' + escapeHtml(item.title) + '</h1>' +
      '<div class="topic-meta"><span class="pill">' + escapeHtml(item.subject.area) + '</span><span class="pill">' + (DATA.lessons[item.id] ? ((DATA.lessons[item.id].examples || []).length >= (DATA.lessonStandard?.minimumExamples || 11) ? "Aula aprofundada · 11+ exemplos" : "Aula em ampliação") : "Roteiro do edital") + '</span>' +
      (progress.completed ? '<span class="pill ready">Dominado</span>' : "") + '</div></div>' +
      '<button class="button outline" data-action="favorite" data-id="' + attr(item.id) + '">' + (fav ? "★ Salvo" : "☆ Favoritar") + "</button></div>";
  }

  function resourceCards(subjectName, topicTitle, query) {
    const search = encodeURIComponent(subjectName + " " + topicTitle);
    return '<div class="resource-grid">' +
      '<div class="resource-card"><strong>Videoaulas no YouTube</strong><span>Busca por aulas relacionadas ao tópico.</span><a href="https://www.youtube.com/results?search_query=' + query + '" target="_blank" rel="noopener">Pesquisar videoaulas ↗</a></div>' +
      '<div class="resource-card"><strong>Toda Matéria</strong><span>Textos e exercícios de revisão.</span><a href="https://www.google.com/search?q=site%3Atodamateria.com.br+' + search + '" target="_blank" rel="noopener">Buscar no Toda Matéria ↗</a></div>' +
      '<div class="resource-card"><strong>Brasil Escola</strong><span>Explicações introdutórias e contextualização.</span><a href="https://www.google.com/search?q=' + search + '" target="_blank" rel="noopener">Buscar artigos ↗</a></div>' +
      '<div class="resource-card"><strong>Khan Academy</strong><span>Prática adicional, sobretudo em Matemática e Ciências.</span><a href="https://www.khanacademy.org/" target="_blank" rel="noopener">Abrir Khan Academy ↗</a></div></div>';
  }

  function renderQuiz() {
    if (!quiz) { setView("assessments"); return; }
    const item = findTopic(quiz.topicId);
    const lesson = DATA.lessons[quiz.topicId];
    if (!item || !lesson) { setView("assessments"); return; }
    const q = lesson.questions[quiz.index];
    const selected = quiz.answers[quiz.index];
    const hasAnswered = selected !== undefined;
    const finished = quiz.finished === true;
    setBreadcrumb("Avaliação / " + item.title);
    if (finished) {
      const correct = quiz.answers.reduce((sum, answer, i) => sum + (answer === lesson.questions[i].correct ? 1 : 0), 0);
      const score = Math.round((correct / lesson.questions.length) * 100);
      app.innerHTML =
        '<div class="quiz-card"><div class="panel lesson-section" style="text-align:center;padding:30px"><div class="eyebrow">Resultado da avaliação</div><h1>' + score + '%</h1>' +
        '<p>Você acertou ' + correct + " de " + lesson.questions.length + " questões em " + escapeHtml(item.title) + ".</p>" +
        '<div class="progress-line" style="margin:20px 0"><span style="width:' + score + '%"></span></div>' +
        '<span class="pill ' + (score >= state.targetScore ? "ready" : "progress") + '">' + (score >= state.targetScore ? "Meta atingida" : "Revisão recomendada") + '</span>' +
        '<p style="margin-top:16px;font-size:12px">' + (score >= state.targetScore ? "Ótimo trabalho! Seu melhor resultado foi registrado. Continue praticando para manter o aprendizado." : "Revise as explicações das questões erradas e tente novamente. O assunto ainda não será marcado como dominado.") + '</p>' +
        '<div style="display:flex;justify-content:center;gap:9px;flex-wrap:wrap;margin-top:20px"><button class="button" data-action="retry-quiz" data-id="' + attr(item.id) + '">Tentar novamente</button><button class="button secondary" data-action="open-topic" data-id="' + attr(item.id) + '">Voltar à aula</button></div></div>' +
        '<section class="panel lesson-section"><h2>Correção comentada</h2>' + lesson.questions.map((question, i) => {
          const ok = quiz.answers[i] === question.correct;
          const picked = quiz.answers[i];
          const optionReview = question.whyOptions ? '<ul class="option-review">' + question.options.map((option, optionIndex) => '<li><strong>' + String.fromCharCode(65 + optionIndex) + '.</strong> ' + escapeHtml(option) + ' — ' + escapeHtml(question.whyOptions[optionIndex] || "") + '</li>').join("") + '</ul>' : "";
          return '<div class="example-card" style="border-color:' + (ok ? "#21a179" : "#c85d5d") + '"><strong>' + (i + 1) + ". " + escapeHtml(question.q) + "</strong><p>" + (ok ? "Você acertou." : "Sua resposta: " + escapeHtml(Number.isInteger(picked) ? question.options[picked] : "Em branco") + ". Resposta correta: " + escapeHtml(question.options[question.correct]) + ".") + '</p><p>' + escapeHtml(question.why) + "</p>" + optionReview + "</div>";
        }).join("") + "</section></div>";
      return;
    }

    app.innerHTML = '<div class="page-heading"><div><div class="eyebrow">Avaliação por assunto</div><h1>' + escapeHtml(item.title) + '</h1><p class="subheading">Leia com atenção e selecione uma alternativa. A correção comentada aparecerá ao concluir.</p></div>' +
      '<button class="button outline" data-action="cancel-quiz">Sair da prova</button></div>' +
      '<div class="quiz-card"><section class="panel lesson-section"><div class="question-number">' + (q.options.length === 5 ? "Questão no padrão de cinco alternativas (A–E)" : "Questão de aquecimento") + " · " + (quiz.index + 1) + " de " + lesson.questions.length + '</div>' +
      '<div class="quiz-progress"><span style="width:' + ((quiz.index + 1) / lesson.questions.length * 100) + '%"></span></div>' +
      '<h2 class="question-title">' + escapeHtml(q.q) + '</h2>' +
      q.options.map((option, i) => {
        let className = "answer-option";
        if (selected === i) className += " selected";
        return '<button class="' + className + '" data-action="choose-answer" data-index="' + i + '">' +
          '<span class="answer-letter">' + String.fromCharCode(65 + i) + '</span><span>' + escapeHtml(option) + "</span></button>";
      }).join("") +
      '<div style="display:flex;justify-content:space-between;gap:10px;margin-top:20px"><span style="font-size:10px;color:var(--muted)">Uma resposta por questão</span>' +
      '<button class="button" data-action="next-question" ' + (hasAnswered ? "" : "disabled") + ">" + (quiz.index === lesson.questions.length - 1 ? "Finalizar avaliação" : "Próxima questão") + " →</button></div></section></div>";
  }

  function renderAssessments() {
    setBreadcrumb("Acompanhar / Provas e simulados");
    const available = allTopics().filter(item => DATA.lessons[item.id]?.questions?.length);
    const pendingSubjects = DATA.subjects.filter(subject => subject.modules.some(module => module.topics.some(topic => !DATA.lessons[topic.id])));
    app.innerHTML =
      '<div class="page-heading"><div><div class="eyebrow">Prática com propósito</div><h1>Provas e avaliações</h1><p class="subheading">Faça primeiro avaliações por assunto. Os simulados completos serão ampliados com o banco de questões.</p></div></div>' +
      '<section class="panel lesson-section"><h2>Estrutura oficial da prova</h2><div class="grid-2"><div class="explain-card"><strong>13/12/2026 · Primeiro dia</strong><p>15 questões de Língua Portuguesa e Literatura Brasileira; 10 de Língua Estrangeira; 20 de Ciências Humanas; e Redação. Duração: 4h30.</p></div><div class="explain-card"><strong>14/12/2026 · Segundo dia</strong><p>15 questões de Matemática e 25 de Ciências da Natureza. Duração: 4h.</p></div></div><p style="font-size:11px;margin-top:14px">A plataforma ainda não reproduz uma prova oficial completa. As avaliações disponíveis são questões autorais para treino.</p></section>' +
      '<div class="section-title"><div><h2>Avaliações por assunto</h2><p>' + available.length + ' assuntos com questões autorais nesta versão.</p></div></div>' +
      '<div class="subject-grid">' + available.map(item => {
        const progress = state.progress[item.id] || {};
        return '<button class="subject-card" data-action="start-quiz" data-id="' + attr(item.id) + '"><div class="subject-card-top"><span class="subject-icon">✓</span><span class="pill ready">' + DATA.lessons[item.id].questions.length + ' questões</span></div><h3>' + escapeHtml(item.title) + '</h3><p>' + escapeHtml(item.subject.name) + '</p><div class="progress-meta"><span>' + (progress.bestScore !== undefined ? "Melhor nota: " + progress.bestScore + "%" : "Ainda não avaliado") + '</span><strong>Iniciar →</strong></div></button>';
      }).join("") + "</div>" +
      '<div class="section-title"><div><h2>Assuntos em preparação</h2><p>Estão no catálogo, mas ainda aguardam questões específicas e revisão comentada.</p></div></div>' +
      '<div class="panel"><p style="font-size:12px;margin:0">' + pendingSubjects.map(subject => escapeHtml(subject.name)).join(" · ") + '</p></div>';
  }

  function renderRevision() {
    setBreadcrumb("Estudar / Revisão");
    const started = allTopics().filter(item => state.progress[item.id]?.started || state.progress[item.id]?.studied);
    const weak = started.filter(item => {
      const score = state.progress[item.id]?.bestScore;
      return score !== undefined && score < state.targetScore;
    });
    const favorites = allTopics().filter(item => state.favorites.includes(item.id));
    const list = [...new Map([...weak, ...favorites, ...started].map(item => [item.id, item])).values()];
    app.innerHTML =
      '<div class="page-heading"><div><div class="eyebrow">Revisão inteligente</div><h1>Seu espaço de revisão</h1><p class="subheading">Encontre assuntos que precisam de reforço, continue aulas iniciadas e reveja seus favoritos.</p></div></div>' +
      '<div class="stats-grid">' + statCard("Com baixo desempenho", weak.length, "Abaixo da meta de " + state.targetScore + "%", "↻") +
      statCard("Favoritos", favorites.length, "Assuntos salvos para rever", "★") +
      statCard("Iniciados", started.length, "Assuntos que você já abriu", "→") +
      statCard("Meta de domínio", state.targetScore + "%", "Você pode ajustar nas configurações", "◎") + "</div>" +
      (list.length ? '<div class="panel"><div class="panel-header"><h3>Lista de revisão</h3><span class="pill">' + list.length + " assuntos</span></div>" +
      '<div class="topic-list">' + list.map(item => topicRow(item, item.subject)).join("") + "</div></div>" :
      '<div class="empty-state">Sua lista está vazia. Abra uma aula ou favorite um assunto para montar sua revisão.</div>');
  }

  function renderLibrary() {
    setBreadcrumb("Estudar / Biblioteca");
    app.innerHTML =
      '<div class="page-heading"><div><div class="eyebrow">Materiais complementares</div><h1>Biblioteca de estudos</h1><p class="subheading">Links externos e lista de leituras indicadas no edital. Os materiais externos dependem de conexão com a internet.</p></div></div>' +
      '<section class="panel lesson-section"><h2>Fontes de apoio</h2><div class="resource-grid">' +
      DATA.resourceSites.map(resource => '<div class="resource-card"><strong>' + escapeHtml(resource.name) + '</strong><span>' + escapeHtml(resource.detail) + '</span><a href="' + attr(resource.url) + '" target="_blank" rel="noopener">Abrir material ↗</a></div>').join("") +
      '</div></section>' +
      '<div class="section-title"><div><h2>Provas anteriores da UNEB</h2><p>Use cadernos oficiais para conhecer a estrutura e treinar leitura, interpretação e aplicação.</p></div><span class="pill ready">2024–2026</span></div>' +
      '<div class="past-paper-grid">' + DATA.examResearch.papers.map(paper => '<article class="resource-card past-paper-card"><span class="pill">' + escapeHtml(paper.year) + '</span><strong>' + escapeHtml(paper.title) + '</strong><span>' + escapeHtml(paper.area) + '</span><a href="' + attr(paper.url) + '" target="_blank" rel="noopener">Abrir caderno ou página oficial ↗</a></article>').join("") + '</div>' +
      '<section class="panel lesson-section"><div class="eyebrow">Padrões observados nos cadernos</div><h2>Como transformar a prova antiga em aprendizagem</h2><div class="exam-insight-grid">' +
      DATA.examResearch.methodNotes.map(note => '<article class="exam-insight"><strong>' + escapeHtml(note.title) + '</strong><p>' + escapeHtml(note.detail) + '</p></article>').join("") + '</div>' +
      '<p class="source-note">As questões de treino do site são autorais. Os cadernos oficiais permanecem nos endereços da UNEB; o conteúdo de terceiros está sujeito às respectivas condições de uso.</p></section>' +
      '<div class="section-title"><div><h2>Produções literárias — Anexo III</h2><p>O edital recomenda a leitura integral das dez obras indicadas.</p></div><span class="pill ready">10 obras</span></div>' +
      '<div class="book-grid">' + DATA.books.map(book => {
        const status = state.bookStatus[book.id] || "Não iniciado";
        return '<div class="book-card"><strong>' + escapeHtml(book.title) + '</strong><span>' + escapeHtml(book.author) + '</span><div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px"><span class="pill ' + (status === "Concluído" ? "ready" : "") + '">' + status + '</span><select class="book-status" data-book="' + attr(book.id) + '" aria-label="Status da leitura de ' + attr(book.title) + '"><option ' + (status === "Não iniciado" ? "selected" : "") + '>Não iniciado</option><option ' + (status === "Lendo" ? "selected" : "") + '>Lendo</option><option ' + (status === "Concluído" ? "selected" : "") + '>Concluído</option></select></div></div>';
      }).join("") + "</div>" +
      '<p class="footer-note">A plataforma não hospeda cópias dos livros. Procure edições legítimas em bibliotecas, livrarias e acervos autorizados.</p>';
  }

  function renderEssay() {
    setBreadcrumb("Estudar / Redação");
    const workshop = DATA.essayWorkshop;
    const rubric = workshop.examContract.rubric;
    const selectedType = workshop.types.find(item => item.id === selectedEssayFormat) || workshop.types[0];
    const perspective = workshop.perspectives.find(item => item.id === selectedEssayPerspective) || workshop.perspectives[0];
    const typeCards = workshop.types.map(item =>
      '<button class="essay-type-card ' + (item.id === selectedType.id ? "active" : "") + '" data-action="essay-format" data-id="' + attr(item.id) + '">' +
      '<span class="essay-type-kicker">' + (item.id === "dissertativo" ? "PRIORIDADE NA PROVA" : "AMPLIAÇÃO DE REPERTÓRIO") + '</span>' +
      '<strong>' + escapeHtml(item.name) + '</strong><span>' + escapeHtml(item.role) + '</span></button>'
    ).join("");
    const typeDetails = '<section class="panel lesson-section essay-detail"><div class="eyebrow">Tipo textual selecionado</div><h2>' + escapeHtml(selectedType.name) + '</h2>' +
      '<p>' + escapeHtml(selectedType.purpose) + '</p><div class="explain-grid">' +
      selectedType.structure.map((item, index) => '<div class="explain-card"><span class="pill">Etapa ' + (index + 1) + '</span><p>' + escapeHtml(item) + '</p></div>').join("") +
      '</div><div class="source-note" style="margin-top:13px"><strong>Exemplo:</strong> ' + escapeHtml(selectedType.example) + '<br><br><strong>Perspectiva:</strong> ' + escapeHtml(selectedType.perspective) + '</div></section>';
    const perspectiveButtons = workshop.perspectives.map(item =>
      '<button class="filter-chip ' + (item.id === perspective.id ? "active" : "") + '" data-action="essay-perspective" data-id="' + attr(item.id) + '">' + escapeHtml(item.name) + '</button>'
    ).join("");
    const lineStudy = workshop.lineModel.paragraphs.map((paragraph, paragraphIndex) =>
      '<section class="panel lesson-section"><div class="line-paragraph-heading"><span class="pill">Parágrafo ' + (paragraphIndex + 1) + '</span><h3>' + escapeHtml(paragraph.label) + '</h3></div>' +
      paragraph.lines.map((line, lineIndex) => {
        const number = workshop.lineModel.paragraphs.slice(0, paragraphIndex).reduce((sum, previous) => sum + previous.lines.length, 0) + lineIndex + 1;
        return '<details class="line-study"><summary><span class="line-number">' + String(number).padStart(2, "0") + '</span><span class="line-text">' + escapeHtml(line[0]) + '</span><span class="line-open">Analisar</span></summary>' +
          '<div class="line-analysis"><strong>Função desta linha</strong><p>' + escapeHtml(line[1]) + '</p></div></details>';
      }).join("") + '</section>'
    ).join("");
    const drafts = state.essayDrafts.length ? '<section class="panel lesson-section"><h2>Seus rascunhos</h2>' +
      state.essayDrafts.slice().reverse().map((draft, index) => {
        const originalIndex = state.essayDrafts.length - 1 - index;
        return '<div class="activity-item"><span class="activity-dot"></span><div style="flex:1"><strong>' + escapeHtml(draft.title) + '</strong><span>' + new Date(draft.updatedAt).toLocaleString("pt-BR") + ' · ' + draft.text.length + ' caracteres</span></div><button class="button outline small" data-action="load-essay" data-index="' + originalIndex + '">Abrir</button></div>';
      }).join("") + '</section>' : "";

    app.innerHTML =
      '<div class="page-heading"><div><div class="eyebrow">Oficina de escrita</div><h1>Laboratório de Redação</h1><p class="subheading">Aprenda a planejar, argumentar, organizar cada parágrafo e revisar um texto. O objetivo é construir uma resposta própria, não decorar um modelo.</p></div><span class="pill ready">Método orientado pela UNEB</span></div>' +
      '<section class="panel essay-contract"><div class="eyebrow">Primeiro: entenda o formato da prova</div><h2>' + escapeHtml(workshop.examContract.title) + '</h2><p>' + escapeHtml(workshop.examContract.summary) + '</p>' +
      '<div class="essay-contract-grid">' + workshop.examContract.points.map((point, index) => '<div class="essay-contract-item"><span>' + (index + 1) + '</span><p>' + escapeHtml(point) + '</p></div>').join("") + '</div>' +
      '<div class="source-note"><strong>Atenção:</strong> ' + escapeHtml(workshop.examContract.caveat) + '</div></section>' +
      '<div class="section-title"><div><h2>Tipos textuais: aprenda a diferença</h2><p>A prova pede um formato específico; conhecer outros tipos ajuda a interpretar textos e desenvolver recursos de escrita.</p></div></div>' +
      '<div class="essay-type-grid">' + typeCards + '</div>' + typeDetails +
      '<section class="panel lesson-section"><div class="eyebrow">Gêneros textuais</div><h2>Tipo textual não é a mesma coisa que gênero</h2><p>O tipo indica a organização predominante do texto. O gênero é uma forma social de comunicação, com finalidade, público e convenções próprias. Um artigo de opinião, por exemplo, costuma ser argumentativo; uma reportagem pode combinar exposição, narração e descrição.</p>' +
      '<div class="essay-genre-grid">' + workshop.genres.map(genre => '<article class="essay-genre-card"><strong>' + escapeHtml(genre.name) + '</strong><p>' + escapeHtml(genre.detail) + '</p><span>' + escapeHtml(genre.use) + '</span></article>').join("") + '</div></section>' +
      '<section class="panel lesson-section"><div class="eyebrow">Perspectivas argumentativas</div><h2>O mesmo tema pode ser analisado por vários ângulos</h2><p>Escolha uma perspectiva para estudar como ela produz uma tese e quais argumentos podem sustentá-la.</p>' +
      '<div class="filter-row">' + perspectiveButtons + '</div>' +
      '<div class="perspective-panel"><h3>' + escapeHtml(perspective.name) + '</h3><p><strong>Pergunta orientadora:</strong> ' + escapeHtml(perspective.question) + '</p>' +
      '<div class="source-note"><strong>Tese possível:</strong> ' + escapeHtml(perspective.thesis) + '</div><h4>Linhas de argumentação</h4><ol>' +
      perspective.arguments.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</ol><p class="caution-text"><strong>Cuidado com simplificações:</strong> ' + escapeHtml(perspective.caution) + '</p></div></section>' +
      '<section class="panel lesson-section"><div class="eyebrow">Aberturas diferentes</div><h2>Quatro maneiras de iniciar sem usar uma fórmula decorada</h2>' +
      '<div class="intro-alternative-grid">' + workshop.introductionAlternatives.map(item => '<article class="intro-alternative"><span class="pill">' + escapeHtml(item.perspective) + '</span><p>“' + escapeHtml(item.text) + '”</p><small>' + escapeHtml(item.explanation) + '</small></article>').join("") + '</div></section>' +
      '<div class="section-title"><div><h2>Redação comentada linha por linha</h2><p>Exemplo autoral de 22 linhas sobre o tema oficial da UNEB 2026. Abra cada linha para entender sua função.</p></div><span class="pill">22 linhas</span></div>' +
      '<section class="panel lesson-section model-intro"><div class="eyebrow">Tema de treino baseado na proposta oficial de 2026</div><h2>' + escapeHtml(workshop.lineModel.theme) + '</h2><p>' + escapeHtml(workshop.lineModel.note) + '</p><div class="line-count-badge">22 <span>linhas de exemplo</span></div></section>' +
      lineStudy +
      '<section class="panel lesson-section"><div class="eyebrow">Barema do edital</div><h2>Como a redação é avaliada</h2><p>Use os critérios como lista de verificação durante a revisão, sem transformar a escrita em uma fórmula rígida.</p>' +
      rubric.map(item => '<div class="rubric-row"><span>' + escapeHtml(item[0]) + '</span><strong>' + item[1].toFixed(1).replace(".", ",") + '</strong><div class="rubric-bar"><span style="width:' + (item[1] * 10) + '%"></span></div></div>').join("") +
      '<div class="rubric-total"><strong>Total</strong><strong>10,0 pontos</strong></div></section>' +
      '<section class="panel lesson-section"><div class="eyebrow">Temas de edições anteriores</div><h2>Treine com propostas reais</h2><div class="past-paper-grid">' +
      workshop.practiceThemes.map(item => '<article class="resource-card"><span class="pill">' + escapeHtml(item.year) + '</span><strong>' + escapeHtml(item.theme) + '</strong><span>' + escapeHtml(item.focus) + '</span><a href="' + attr(item.url) + '" target="_blank" rel="noopener">Abrir caderno oficial ↗</a></article>').join("") +
      '</div></section>' +
      '<section class="panel lesson-section"><div class="eyebrow">Sua vez</div><h2>Escreva e acompanhe as linhas</h2><p>Use Enter para iniciar cada nova linha. A contagem é uma estimativa baseada nas quebras de linha digitadas; a quantidade real depende da letra e da folha oficial.</p>' +
      '<label class="field-label" for="essayTitle">Tema do treino</label><input id="essayTitle" class="essay-input" placeholder="Digite o tema da sua redação">' +
      '<label class="field-label" for="essayText">Seu texto</label><textarea id="essayText" class="essay-editor" rows="16" placeholder="Escreva sua introdução, seus argumentos e sua conclusão..."></textarea>' +
      '<div class="essay-editor-footer"><span id="essayLineInfo" class="line-counter">0 linhas digitadas · meta de treino: 20–30</span><span id="essayWordInfo" class="word-counter">0 palavras</span></div>' +
      '<div class="essay-editor-actions"><button class="button" data-action="save-essay">Salvar rascunho</button><button class="button secondary" data-action="clear-essay">Limpar campos</button></div>' +
      '<div class="source-note" style="margin-top:14px">A contagem automática não substitui a conferência manual. O site não atribui nota automática: a qualidade argumentativa exige revisão criteriosa.</div></section>' +
      drafts +
      '<div class="footer-note">Estude os tipos textuais para ampliar repertório, mas siga sempre o comando específico da proposta da UNEB.</div>';
    updateEssayCounters();
  }

  function updateEssayCounters() {
    const text = document.getElementById("essayText");
    const lineInfo = document.getElementById("essayLineInfo");
    const wordInfo = document.getElementById("essayWordInfo");
    if (!text || !lineInfo || !wordInfo) return;
    const value = text.value.trim();
    const lines = value ? value.split(/\n/).filter(line => line.trim()).length : 0;
    const words = value ? value.split(/\s+/).filter(Boolean).length : 0;
    lineInfo.textContent = lines + " linhas digitadas · meta de treino: 20–30";
    lineInfo.classList.toggle("in-range", lines >= 20 && lines <= 30);
    lineInfo.classList.toggle("out-range", lines > 30);
    wordInfo.textContent = words + " palavras";
  }

  function renderPerformance() {
    setBreadcrumb("Acompanhar / Desempenho");
    const stats = overallStats();
    const subjectRows = DATA.subjects.map(subject => {
      const s = subjectStats(subject);
      return '<div class="activity-item"><div style="flex:1"><strong>' + escapeHtml(subject.name) + '</strong><span>' + s.completed + " de " + s.total + ' assuntos dominados</span><div class="progress-line" style="margin-top:7px"><span style="width:' + s.percent + '%"></span></div></div><strong>' + s.percent + "%</strong></div>";
    }).join("");
    const attempts = state.attempts.slice(-8).reverse();
    app.innerHTML =
      '<div class="page-heading"><div><div class="eyebrow">Acompanhar evolução</div><h1>Meu desempenho</h1><p class="subheading">Veja o que já estudou, acompanhe suas notas e identifique onde concentrar a revisão.</p></div></div>' +
      '<div class="stats-grid">' + statCard("Assuntos dominados", stats.completed, "Meta de domínio atingida", "✓") +
      statCard("Tópicos catalogados", stats.total, "Programa organizado no site", "▤") +
      statCard("Avaliações realizadas", stats.attempts, "Histórico salvo localmente", "✎") +
      statCard("Média geral", stats.average === null ? "—" : stats.average + "%", "Média simples das tentativas", "∑") + "</div>" +
      '<div class="grid-2"><section class="panel"><div class="panel-header"><h3>Progresso por matéria</h3></div><div class="activity-list">' + subjectRows + "</div></section>" +
      '<section class="panel"><div class="panel-header"><h3>Últimas avaliações</h3></div>' +
      (attempts.length ? '<div class="activity-list">' + attempts.map(attempt => '<div class="activity-item"><span class="activity-dot"></span><div style="flex:1"><strong>' + escapeHtml(attempt.topicTitle) + '</strong><span>' + escapeHtml(attempt.subjectName) + ' · ' + new Date(attempt.date).toLocaleDateString("pt-BR") + '</span></div><strong>' + attempt.score + '%</strong></div>').join("") + "</div>" :
      '<div class="empty-state">Você ainda não realizou avaliações.</div>') + "</section></div>";
  }

  function renderSettings() {
    setBreadcrumb("Configurações");
    app.innerHTML =
      '<div class="page-heading"><div><div class="eyebrow">Preferências locais</div><h1>Configurações</h1><p class="subheading">Ajuste sua trilha de língua estrangeira e a meta de domínio.</p></div></div>' +
      '<section class="panel lesson-section"><h2>Preferências de estudo</h2>' +
      '<div class="setting-row"><div><strong>Língua estrangeira</strong><span>Escolha a trilha que corresponde à opção da sua inscrição.</span></div>' +
      '<select id="languageChoice"><option value="ingles" ' + (state.language === "ingles" ? "selected" : "") + '>Inglês</option><option value="espanhol" ' + (state.language === "espanhol" ? "selected" : "") + '>Espanhol</option><option value="frances" ' + (state.language === "frances" ? "selected" : "") + '>Francês</option></select></div>' +
      '<div class="setting-row"><div><strong>Meta de domínio</strong><span>Percentual mínimo para considerar um assunto dominado.</span></div>' +
      '<select id="targetScore"><option value="70" ' + (state.targetScore === 70 ? "selected" : "") + '>70%</option><option value="75" ' + (state.targetScore === 75 ? "selected" : "") + '>75%</option><option value="80" ' + (state.targetScore === 80 ? "selected" : "") + '>80%</option><option value="90" ' + (state.targetScore === 90 ? "selected" : "") + '>90%</option></select></div>' +
      '<div class="setting-row"><div><strong>Salvar preferências</strong><span>As alterações são guardadas no navegador.</span></div><button class="button small" data-action="save-settings">Salvar</button></div></section>' +
      '<section class="panel lesson-section"><h2>Backup do progresso</h2><p>Exporte um arquivo JSON para guardar seu histórico, favoritos, notas, rascunhos e status de leitura. Importe esse arquivo em outro navegador para recuperar os dados.</p>' +
      '<div style="display:flex;gap:9px;flex-wrap:wrap"><button class="button" data-action="export-data">Exportar backup</button><button class="button secondary" data-action="import-data">Importar backup</button></div>' +
      '<div class="source-note" style="margin-top:14px">O progresso fica neste navegador e neste dispositivo. Não há sincronização automática na nuvem.</div></section>' +
      '<section class="panel lesson-section"><h2>Apagar progresso local</h2><p>Esta ação remove notas, assuntos concluídos, favoritos, rascunhos e status de leitura deste navegador.</p><button class="button outline" data-action="reset-data">Apagar meus dados locais</button></section>';
  }

  function renderSearch() {
    setBreadcrumb("Busca / Resultados");
    const query = searchTerm.toLocaleLowerCase("pt-BR");
    const results = allTopics().filter(item =>
      (item.title + " " + item.subject.name + " " + item.module.title + " " + item.subject.area).toLocaleLowerCase("pt-BR").includes(query)
    ).slice(0, 80);
    app.innerHTML =
      '<div class="page-heading"><div><div class="eyebrow">Busca geral</div><h1>Resultados da pesquisa</h1><p class="subheading">Encontramos ' + results.length + ' assunto(s) para “' + escapeHtml(searchTerm) + '”.</p></div></div>' +
      (results.length ? '<div class="panel"><div class="topic-list">' + results.map(item => topicRow(item, item.subject)).join("") + "</div></div>" :
      '<div class="empty-state">Nenhum resultado. Tente pesquisar com menos palavras ou outro termo.</div>');
  }

  function openSubject(id) {
    selectedSubject = id;
    view = "subject";
    quiz = null;
    updateNav();
    render();
  }

  function openTopic(id) {
    selectedTopic = id;
    const item = findTopic(id);
    if (!item) return;
    selectedSubject = item.subject.id;
    view = "topic";
    quiz = null;
    updateNav();
    render();
  }

  function startQuiz(id) {
    const lesson = DATA.lessons[id];
    if (!lesson || !lesson.questions?.length) {
      showToast("A avaliação específica deste assunto ainda está em preparação.");
      return;
    }
    quiz = { topicId: id, index: 0, answers: [], finished: false };
    view = "quiz";
    render();
  }

  function finishQuiz() {
    const item = findTopic(quiz.topicId);
    const lesson = DATA.lessons[quiz.topicId];
    const correct = quiz.answers.reduce((sum, answer, index) => sum + (answer === lesson.questions[index].correct ? 1 : 0), 0);
    const score = Math.round(correct / lesson.questions.length * 100);
    const previous = state.progress[quiz.topicId] || {};
    state.progress[quiz.topicId] = {
      ...previous,
      started: true,
      bestScore: Math.max(previous.bestScore || 0, score),
      lastScore: score,
      attempts: (previous.attempts || 0) + 1,
      completed: Math.max(previous.bestScore || 0, score) >= state.targetScore,
      lastAttempt: new Date().toISOString()
    };
    state.attempts.push({
      topicId: quiz.topicId,
      topicTitle: item.title,
      subjectId: item.subject.id,
      subjectName: item.subject.name,
      score,
      correct,
      total: lesson.questions.length,
      date: new Date().toISOString()
    });
    saveState();
    quiz.finished = true;
    render();
  }

  function exportData() {
    const payload = { exportedAt: new Date().toISOString(), app: "UNEB PREPARA", state };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "uneb-prepara-backup.json";
    link.click();
    URL.revokeObjectURL(url);
    showToast("Backup exportado.");
  }

  function importDataFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const imported = parsed.state || parsed;
        if (!imported || typeof imported !== "object" || !imported.progress || !Array.isArray(imported.favorites)) {
          throw new Error("Formato não reconhecido");
        }
        state = { ...structuredCloneSafe(defaultState), ...imported };
        saveState();
        showToast("Backup importado com sucesso.");
        render();
      } catch (error) {
        showToast("Arquivo inválido. Selecione um backup do UNEB PREPARA.");
      }
    };
    reader.readAsText(file);
  }

  function handleClick(event) {
    const nav = event.target.closest("[data-view]");
    if (nav && nav.dataset.view) {
      setView(nav.dataset.view);
      return;
    }
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;

    if (action === "open-subject") openSubject(id);
    else if (action === "open-topic") openTopic(id);
    else if (action === "open-subjects") setView("subjects");
    else if (action === "filter-area") { activeFilter = button.dataset.area; renderSubjects(); }
    else if (action === "favorite") toggleFavorite(id);
    else if (action === "mark-studied") markStudied(id);
    else if (action === "start-quiz" || action === "retry-quiz") startQuiz(id);
    else if (action === "choose-answer") {
      if (quiz && !quiz.finished) {
        quiz.answers[quiz.index] = Number(button.dataset.index);
        renderQuiz();
      }
    } else if (action === "next-question") {
      if (quiz.answers[quiz.index] === undefined) return;
      if (quiz.index === DATA.lessons[quiz.topicId].questions.length - 1) finishQuiz();
      else { quiz.index += 1; renderQuiz(); }
    } else if (action === "cancel-quiz") {
      quiz = null; view = "assessments"; render();
    } else if (action === "flip-card") {
      const answer = button.querySelector(".flash-answer");
      if (answer) answer.hidden = !answer.hidden;
    } else if (action === "save-settings") {
      const language = document.getElementById("languageChoice")?.value;
      const score = Number(document.getElementById("targetScore")?.value || 80);
      if (["ingles", "espanhol", "frances"].includes(language)) state.language = language;
      if ([70, 75, 80, 90].includes(score)) state.targetScore = score;
      saveState(); showToast("Preferências salvas."); render();
    } else if (action === "export-data") exportData();
    else if (action === "import-data") document.getElementById("importFile").click();
    else if (action === "reset-data") {
      if (confirm("Tem certeza? Todo o progresso local será apagado deste navegador.")) {
        state = structuredCloneSafe(defaultState); saveState(); showToast("Dados locais apagados."); render();
      }
    } else if (action === "essay-format") {
      selectedEssayFormat = button.dataset.id || "dissertativo";
      renderEssay();
    } else if (action === "essay-perspective") {
      selectedEssayPerspective = button.dataset.id || "educacional";
      renderEssay();
    } else if (action === "save-essay") {
      const title = document.getElementById("essayTitle")?.value.trim();
      const text = document.getElementById("essayText")?.value.trim();
      if (!title || !text) { showToast("Informe o tema e escreva seu rascunho antes de salvar."); return; }
      state.essayDrafts.push({ title, text, updatedAt: new Date().toISOString() });
      saveState(); showToast("Rascunho salvo neste navegador."); renderEssay();
    } else if (action === "clear-essay") {
      const title = document.getElementById("essayTitle"); const text = document.getElementById("essayText");
      if (title) title.value = ""; if (text) text.value = "";
    } else if (action === "load-essay") {
      const draft = state.essayDrafts[Number(button.dataset.index)];
      if (draft) {
        const title = document.getElementById("essayTitle"); const text = document.getElementById("essayText");
        if (title) title.value = draft.title; if (text) text.value = draft.text;
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
        showToast("Rascunho carregado nos campos.");
      }
    }
  }

  function handleChange(event) {
    const target = event.target;
    if (target.matches(".book-status")) {
      state.bookStatus[target.dataset.book] = target.value;
      saveState();
      showToast("Leitura atualizada.");
      renderLibrary();
    } else if (target.id === "importFile") {
      importDataFile(target.files[0]);
      target.value = "";
    }
  }

  function handleSearch() {
    searchTerm = searchInput.value.trim();
    if (searchTerm.length >= 2) {
      view = "search";
      quiz = null;
      render();
      searchInput.focus();
      searchInput.value = searchTerm;
    } else if (view === "search" && !searchTerm) {
      view = "subjects";
      render();
    }
  }

  document.addEventListener("click", handleClick);
  document.addEventListener("change", handleChange);
  document.addEventListener("input", event => {
    if (event.target && event.target.id === "essayText") updateEssayCounters();
  });
  if (searchInput) {
    let searchDelay;
    searchInput.addEventListener("input", () => {
      clearTimeout(searchDelay);
      searchDelay = setTimeout(handleSearch, 180);
    });
    searchInput.addEventListener("keydown", event => {
      if (event.key === "Escape") { searchInput.value = ""; searchTerm = ""; if (view === "search") setView("subjects"); }
    });
  }
  document.getElementById("menuToggle")?.addEventListener("click", () => sidebar.classList.toggle("open"));
  document.getElementById("exportButton")?.addEventListener("click", exportData);

  render();
})();