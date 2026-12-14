(function () {
  "use strict";

  const DATA = window.UNEB_STUDY_DATA;
  const LEARNING = DATA.learning || { subjectGuides: {}, moduleGuides: {}, formulas: {}, formulaRefs: {} };
  const STUDY_BOOKS = window.UNEB_STUDY_BOOKS || {};
  const STORAGE_KEY = "uneb-prepara-progress-v1";
  const app = document.getElementById("app");
  const breadcrumb = document.getElementById("breadcrumb");
  const searchInput = document.getElementById("globalSearch");
  const toast = document.getElementById("toast");
  const sidebar = document.getElementById("sidebar");
  const appShell = document.querySelector(".app-shell");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");
  const menuToggle = document.getElementById("menuToggle");

  let view = "home";
  let selectedSubject = null;
  let selectedTopic = null;
  let selectedBookPage = 0;
  let quiz = null;
  let searchTerm = "";
  let activeFilter = "Todas";
  let toastTimer = null;
  let selectedEssayFormat = "dissertativo";
  let selectedEssayPerspective = "educacional";
  let selectedEssayModel = "care-work";
  let essayWorkingDraft = { title: "", text: "" };
  let essayReviewFilterYear = "Todos";

  const defaultState = {
    version: 1,
    progress: {},
    favorites: [],
    attempts: [],
    bookStatus: {},
    essayDrafts: [],
    essayReviews: [],
    language: "ingles",
    targetScore: 80,
    lastOpened: null,
    settings: { compact: false },
    intensiveCompleted: []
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
        essayDrafts: Array.isArray(saved.essayDrafts) ? saved.essayDrafts : [],
        essayReviews: Array.isArray(saved.essayReviews) ? saved.essayReviews : [],
        intensiveCompleted: Array.isArray(saved.intensiveCompleted) ? saved.intensiveCompleted : []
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

  function isMobileLayout() {
    return window.innerWidth <= 800;
  }

  function setSidebarOpen(open) {
    if (isMobileLayout()) {
      sidebar.classList.toggle("open", open);
      if (sidebarBackdrop) sidebarBackdrop.classList.toggle("visible", open);
    } else {
      appShell.classList.toggle("sidebar-hidden", !open);
      sidebar.classList.remove("open");
      if (sidebarBackdrop) sidebarBackdrop.classList.remove("visible");
    }
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Ocultar menu lateral" : "Mostrar menu lateral");
      menuToggle.title = open ? "Ocultar menu lateral" : "Mostrar menu lateral";
    }
  }

  function toggleSidebar() {
    const open = isMobileLayout()
      ? !sidebar.classList.contains("open")
      : appShell.classList.contains("sidebar-hidden");
    setSidebarOpen(open);
  }

  function closeSidebarOnMobile() {
    if (isMobileLayout()) setSidebarOpen(false);
  }

  function setView(nextView) {
    view = nextView;
    quiz = null;
    selectedTopic = null;
    selectedSubject = null;
    selectedBookPage = 0;
    searchTerm = "";
    if (searchInput) searchInput.value = "";
    closeSidebarOnMobile();
    updateNav();
    render();
  }

  function updateNav() {
    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.toggle("active", button.dataset.view === view ||
        (view === "subject" && button.dataset.view === "subjects") ||
        (view === "topic" && button.dataset.view === "subjects") ||
        (view === "book" && button.dataset.view === "subjects"));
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
    document.body.classList.toggle("reading-mode", view === "topic");
    document.body.classList.toggle("subject-reading-mode", view === "subject");
    updateNav();
    if (view === "home") renderHome();
    else if (view === "subjects") renderSubjects();
    else if (view === "intensive") renderIntensive();
    else if (view === "subject") renderSubject();
    else if (view === "book") renderStudyBook();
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
    const recent = state.lastOpened ? findTopic(state.lastOpened) : null;
    const nextTopic = recent || allTopics().find(item => !state.progress[item.id]?.completed);
    setBreadcrumb("Início / Matérias");
    app.innerHTML =
      '<div class="home-study-page">' +
      '<header class="home-study-heading"><div class="eyebrow">UNEB PREPARA · VESTIBULAR 2027</div>' +
      '<h1>Escolha um assunto e comece a estudar.</h1>' +
      '<p>Conteúdo organizado em capítulos, explicações progressivas, exemplos resolvidos e exercícios para praticar.</p>' +
      (nextTopic ? '<button class="button home-continue-button" data-action="open-topic" data-id="' + attr(nextTopic.id) + '">' +
        (recent ? 'Continuar: ' : 'Começar por: ') + escapeHtml(nextTopic.title) + ' →</button>' : '') +
      '</header>' +
      '<section class="home-subject-section"><div class="home-section-heading"><div><div class="eyebrow">Programa de estudo</div><h2>Matérias</h2></div>' +
      '<span>' + DATA.subjects.length + ' disciplinas e trilhas</span></div>' +
      '<div class="home-subject-list">' + DATA.subjects.map(subject =>
        '<button class="home-subject-row" data-action="open-subject" data-id="' + attr(subject.id) + '">' +
        '<span class="home-subject-mark">' + escapeHtml(subject.icon || "•") + '</span>' +
        '<span class="home-subject-copy"><strong>' + escapeHtml(subject.name) + '</strong><small>' + escapeHtml(subject.description) + '</small></span>' +
        '<span class="home-subject-area">' + escapeHtml(subject.area) + '</span><span class="home-subject-arrow">→</span></button>'
      ).join("") + '</div>' +
      '<p class="home-language-note">Inglês, Espanhol e Francês são trilhas alternativas. Estude a língua escolhida na inscrição.</p></section>' +
      '</div>';
  }


  function renderIntensive() {
    const blocks = [
      {
        id: "port", time: "45 min", title: "Português e Literatura", questions: "15 questões no 1º dia",
        focus: "Leitura de texto-base, inferência, coesão, figuras de linguagem, tipologia textual e leitura das obras do Anexo III.",
        method: "Resolva primeiro pelo trecho. Localize a palavra ou passagem que sustenta a alternativa; depois nomeie o recurso linguístico ou literário.",
        evidence: "Na prova de 2026, um trecho de Capitães da Areia foi usado para cobrar prosopopeia e comparação; outros itens exploraram descrição e interpretação de comportamento em Capitães da Areia e Torto Arado.",
        subjects: ["portugues", "literatura"],
        tasks: ["Interpretação: ideia central, inferência e ironia.", "Coesão: referente de pronomes, conectivos e elipse.", "Figuras: metáfora, comparação, prosopopeia e metonímia.", "Obras: narrador, personagens, conflito, espaço e temas sociais."]
      },
      {
        id: "language", time: "20 min", title: "Língua estrangeira", questions: "10 questões no 1º dia",
        focus: "Compreensão de textos verbais e não verbais, vocabulário em contexto, conectores e estruturas gramaticais funcionais.",
        method: "Leia título, imagem, fonte e primeiro/último parágrafo. Procure a informação pedida; não traduza palavra por palavra.",
        evidence: "O edital exige identificar ideias centrais e específicas, inferir sentido pelo contexto e reconhecer recursos de coesão. A língua cobrada é a escolhida na inscrição.",
        subjects: ["ingles", "espanhol", "frances"],
        tasks: ["Tema e propósito do texto.", "Cognatos e falsos cognatos.", "Conectores de causa, contraste, conclusão e adição.", "Pronomes, tempos verbais e palavras retomadas no texto."]
      },
      {
        id: "human", time: "45 min", title: "História, Geografia e Atualidades", questions: "20 questões no 1º dia",
        focus: "Relacionar processos históricos, território, economia, sociedade e ambiente. A prova apresenta as áreas de forma integrada.",
        method: "Monte relações de causa e consequência. Em mapas e gráficos, leia título, legenda, escala, unidade e recorte temporal antes de concluir.",
        evidence: "O Anexo II destaca História do Brasil e da Bahia, sistema colonial, Conjuração Baiana, Independência, escravidão, República, Vargas, guerras mundiais e Guerra Fria; em Geografia, Nordeste, Bahia, urbanização, economia e impactos ambientais.",
        subjects: ["historia", "geografia"],
        tasks: ["Colônia: escravidão, economia, Salvador e Conjuração Baiana.", "Século XIX: Independência, Império, abolição e República.", "Século XX: Vargas, guerras, Guerra Fria e ditadura.", "Geografia: população, urbanização, região Nordeste, Bahia e meio ambiente."]
      },
      {
        id: "essay", time: "35 min", title: "Redação", questions: "Uma produção textual no 1º dia",
        focus: "Texto claro, coeso e argumentativo, com tese definida, desenvolvimento organizado e conclusão coerente.",
        method: "Treine um projeto de texto de 5 linhas antes de escrever: tema delimitado, tese, argumento 1, argumento 2 e direção da conclusão.",
        evidence: "O barema do edital distribui 3,0 pontos para escrita formal; 2,5 para entendimento do tema; 2,5 para seleção e organização dos argumentos; e 2,0 para conclusão com propostas coerentes.",
        subjects: ["redacao"],
        tasks: ["Introdução: contextualização breve + tese explícita.", "Desenvolvimento: uma ideia central por parágrafo, explicada e exemplificada.", "Conclusão: retome a tese e apresente encaminhamento coerente.", "Revise concordância, pontuação, repetição e conectivos."]
      },
      {
        id: "math", time: "40 min", title: "Matemática", questions: "15 questões no 2º dia",
        focus: "Aritmética aplicada, porcentagem, proporcionalidade, funções, sequências, geometria, probabilidade e leitura de dados.",
        method: "Escreva os dados, identifique o que se pede, escolha a relação matemática, calcule e confira unidade e ordem de grandeza.",
        evidence: "Em 2026 apareceram situações de porcentagem combinada com área de trapézio, intervalos de medicamentos, decaimento exponencial com logaritmos e maximização de área de um retângulo.",
        subjects: ["matematica"],
        tasks: ["Porcentagem, razão, proporção e regra de três.", "PA/PG, funções do 1º e 2º graus, exponencial e logaritmo.", "Áreas, volumes, semelhança e trigonometria básica.", "MDC/MMC, contagem, probabilidade, tabelas e gráficos."]
      },
      {
        id: "nature", time: "60 min", title: "Física, Química e Biologia", questions: "25 questões no 2º dia",
        focus: "Ciências da Natureza é apresentada de forma integrada e contextualizada. Priorize fenômeno, dados, relações e interpretação.",
        method: "Identifique primeiro o fenômeno e as grandezas envolvidas. Depois use conceito ou cálculo. Em Química e Biologia, leia cuidadosamente unidades, pH, gráficos e relações de causa e efeito.",
        evidence: "Em 2026 houve Física com alavanca e equilíbrio do braço, calor e ressonância; Química com polímeros e pH; Biologia com a ação do etileno no amadurecimento de frutos e queda de folhas.",
        subjects: ["fisica", "quimica", "biologia"],
        tasks: ["Física: unidades, gráficos, movimento, forças, energia, calor, ondas e eletricidade.", "Química: matéria e misturas, átomo, tabela periódica, ligações, estequiometria, soluções e pH.", "Biologia: célula, genética, evolução, ecologia, fisiologia e hormônios vegetais.", "Treine a leitura de situações do cotidiano: energia, ambiente, saúde, materiais e tecnologia."]
      },
      {
        id: "review", time: "30 min", title: "Correção e estratégia de prova", questions: "Fechamento das cinco horas",
        focus: "Transforme os erros em uma lista curta de revisão. Não gaste o fim do estudo relendo tudo.",
        method: "Para cada erro, escreva: assunto, motivo do erro e regra que resolve. Refaça a questão sem olhar a resposta.",
        evidence: "As provas de 2026 têm cinco alternativas e exigem selecionar uma resposta. O edital também valoriza interpretar fatos e dados, argumentar com clareza e raciocinar logicamente.",
        subjects: [],
        tasks: ["Refaça todas as questões erradas sem consultar a resolução.", "Separe erro de conteúdo, interpretação, conta ou distração.", "Memorize apenas fórmulas e relações que você realmente usou.", "Separe documento, caneta transparente e trajeto da prova."]
      }
    ];
    const courseContent = window.UNEB_INTENSIVE_CONTENT || {};
    const renderIntensiveLesson = (block) => {
      const lesson = courseContent[block.id];
      const chapters = (window.UNEB_INTENSIVE_TOPICS && window.UNEB_INTENSIVE_TOPICS[block.id]) || [];
      const teach = (lesson && lesson.teach || []).map(item => '<section class="intensive-teach"><h3>' + escapeHtml(item[0]) + '</h3><p>' + escapeHtml(item[1]) + '</p></section>').join("");
      const examples = (lesson && lesson.examples || []).map((item,i) => '<details class="worked-example"' + (i===0?' open':'') + '><summary><span class="worked-example-number">Exemplo ' + (i+1) + '</span><strong>' + escapeHtml(item[0]) + '</strong><span class="worked-example-open">Ver explicação</span></summary><div class="worked-example-body"><p><strong>Situação</strong> ' + escapeHtml(item[1]) + '</p><p><strong>Resolução explicada</strong> ' + escapeHtml(item[2]) + '</p></div></details>').join("");
      const checks = (lesson && lesson.check || []).map((item,i) => '<details class="intensive-check"><summary>Questão ' + (i+1) + ': ' + escapeHtml(item[0]) + '</summary><div><ol type="A">' + item[1].map(option => '<li>' + escapeHtml(option) + '</li>').join("") + '</ol><p><strong>Gabarito: ' + String.fromCharCode(65+item[2]) + '.</strong> ' + escapeHtml(item[3]) + '</p></div></details>').join("");
      const chapterHtml = chapters.map((chapter,index) => {
        const explanation = chapter.explain.map((paragraph,i) => '<p>' + escapeHtml(paragraph) + '</p>').join("");
        const formulas = (chapter.formulas || []).map(formula => '<div class="intensive-formula"><h4>' + escapeHtml(formula[0]) + '</h4><div class="intensive-equation">' + (window.UNEB_MATH_RENDERER ? window.UNEB_MATH_RENDERER.render(formula[1]) : escapeHtml(formula[1])) + '</div><p>' + escapeHtml(formula[2]) + '</p><p><strong>Por que essa fórmula funciona:</strong> ' + escapeHtml(formula[3]) + '</p></div>').join("");
        const chapterExamples = chapter.examples.map((example,i) => '<details class="worked-example"' + (i===0?' open':'') + '><summary><span class="worked-example-number">Exemplo ' + (i+1) + '</span><strong>' + escapeHtml(example[0]) + '</strong><span class="worked-example-open">Ver resolução</span></summary><div class="worked-example-body"><p><strong>Situação</strong> ' + escapeHtml(example[1]) + '</p><p><strong>Explicação</strong> ' + escapeHtml(example[2]) + '</p></div></details>').join("");
        const chapterQuestions = chapter.questions.map((q,i) => '<details class="intensive-check"><summary>Questão ' + (i+1) + ': ' + escapeHtml(q[0]) + '</summary><div><ol type="A">' + q[1].map(option=>'<li>'+escapeHtml(option)+'</li>').join("") + '</ol><p><strong>Gabarito: ' + String.fromCharCode(65+q[2]) + '.</strong> ' + escapeHtml(q[3]) + '</p></div></details>').join("");
        return '<details class="intensive-topic-chapter" ' + (index===0?'open':'') + '><summary><span class="intensive-topic-index">' + (index+1) + '</span><span><strong>' + escapeHtml(chapter.title) + '</strong><small>' + (chapter.formulas && chapter.formulas.length ? 'Conceitos, fórmulas explicadas e exemplos resolvidos' : 'Conceitos, situações variadas e exemplos') + '</small></span></summary><div class="intensive-topic-body"><p class="intensive-topic-intro">' + escapeHtml(chapter.intro) + '</p><h4>Entenda o conteúdo</h4>' + explanation + (formulas ? '<h4>Fórmulas e raciocínio</h4>' + formulas : '') + '<h4>Exemplos de formas diferentes</h4>' + chapterExamples + '<h4>Pratique e confira a explicação</h4>' + chapterQuestions + '</div></details>';
      }).join("");
      if (!lesson && !chapters.length) return "";
      return '<section class="intensive-real-lesson"><div class="eyebrow">AULA GUIADA · CONTEÚDO POR ASSUNTO</div>' + (lesson ? '<h3>' + escapeHtml(lesson.title) + '</h3>' + teach + '<h3>Exemplos resolvidos</h3>' + examples + '<h3>Questões de revisão</h3>' + checks : '') + (chapters.length ? '<h3>Assuntos explicados individualmente</h3>' + chapterHtml : '') + '</section>';
    };
    const done = state.intensiveCompleted || [];
    const completed = blocks.filter(block => done.includes(block.id)).length;
    const languageName = ({ingles:"Inglês", espanhol:"Espanhol", frances:"Francês"})[state.language] || "Língua estrangeira";
    setBreadcrumb("Preparação / Reta final de cinco horas");
    app.innerHTML =
      '<div class="intensive-page">' +
      '<header class="intensive-hero"><div class="eyebrow">UNEB 2027 · PREPARAÇÃO DE ALTA PRIORIDADE</div>' +
      '<h1>Treino intensivo de cinco horas</h1>' +
      '<p>Estudo direcionado ao edital e ao estilo das questões recentes. O objetivo é ganhar pontos com leitura atenta, domínio dos fundamentos e prática comentada — não tentar decorar o Ensino Médio inteiro.</p>' +
      '<div class="intensive-progress"><div><strong>' + completed + ' de 7 blocos concluídos</strong><span>' + Math.round(completed / blocks.length * 100) + '% do roteiro</span></div><div class="progress-line"><span style="width:' + (completed / blocks.length * 100) + '%"></span></div></div>' +
      '<p class="intensive-language">Idioma definido no seu plano: <strong>' + languageName + '</strong>. Confira se é o mesmo escolhido na inscrição.</p></header>' +
      '<section class="intensive-exam-grid"><article><span>13 dez 2026 · 1º dia</span><strong>45 questões + redação</strong><small>Português/Literatura (15), língua estrangeira (10), Humanas (20) e redação · 4h30.</small></article>' +
      '<article><span>14 dez 2026 · 2º dia</span><strong>40 questões</strong><small>Matemática (15) e Ciências da Natureza (25) · 4h.</small></article></section>' +
      '<div class="intensive-warning"><strong>Como usar:</strong> cumpra o tempo de cada bloco, resolva questões de múltipla escolha e registre os erros. Faça pausas de cinco minutos após os cinco primeiros blocos; elas já estão incluídas no total de cinco horas.</div>' +
      '<div class="intensive-block-list">' +
      blocks.map((block,index) => '<article class="intensive-block ' + (done.includes(block.id) ? "is-complete" : "") + '">' +
        '<div class="intensive-block-top"><span class="intensive-number">' + String(index+1).padStart(2,"0") + '</span><div><span class="intensive-time">' + block.time + '</span><h2>' + block.title + '</h2><small>' + block.questions + '</small></div>' +
        '<button class="intensive-done" data-action="toggle-intensive" data-id="' + block.id + '">' + (done.includes(block.id) ? "Concluído ✓" : "Marcar concluído") + '</button></div>' +
        '<p class="intensive-focus">' + block.focus + '</p>' +
        '<div class="intensive-two-col"><div><strong>Como estudar</strong><p>' + block.method + '</p></div><div><strong>O que as provas anteriores mostram</strong><p>' + block.evidence + '</p></div></div>' +
        '<ul>' + block.tasks.map(task => '<li>' + task + '</li>').join("") + '</ul>' +
        renderIntensiveLesson(block) +
        (block.subjects.length ? '<div class="intensive-links">' + block.subjects.map(subjectId => {
          const subject = findSubject(subjectId);
          if (!subject) return "";
          return '<button class="button secondary small" data-action="open-subject" data-id="' + attr(subjectId) + '">Estudar ' + escapeHtml(subject.name) + ' →</button>';
        }).join("") + '</div>' : '') +
      '</article>').join("") +
      '</div>' +
      '<section class="intensive-last"><h2>Regra de ouro para a prova</h2><p>Não marque pela aparência da alternativa. Volte ao texto, aos dados ou ao enunciado e encontre a evidência que sustenta sua escolha. Em cálculo, confira unidade, sinal e se o resultado responde exatamente ao problema.</p>' +
      '<button class="button outline" data-action="reset-intensive">Reiniciar o roteiro de cinco horas</button></section>' +
      '</div>';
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
      '<div class="page-heading"><div><div class="eyebrow">Programa de estudo</div><h1>Matérias</h1>' +
      '<p class="subheading">Escolha uma disciplina para abrir seu conteúdo, percorrer os módulos e estudar cada assunto.</p></div></div>' +
      '<div class="filter-row">' + groups.map(group => '<button class="filter-chip ' + (group === activeFilter ? "active" : "") + '" data-action="filter-area" data-area="' + attr(group) + '">' + group + "</button>").join("") + "</div>" +
      '<div class="home-subject-list">' + filtered.map(subject =>
        '<button class="home-subject-row" data-action="open-subject" data-id="' + attr(subject.id) + '">' +
        '<span class="home-subject-mark">' + escapeHtml(subject.icon || "•") + '</span>' +
        '<span class="home-subject-copy"><strong>' + escapeHtml(subject.name) + '</strong><small>' + escapeHtml(subject.description) + '</small></span>' +
        '<span class="home-subject-area">' + escapeHtml(subject.area) + '</span><span class="home-subject-arrow">→</span></button>'
      ).join("") + '</div>' +
      '<p class="footer-note">Inglês, Espanhol e Francês aparecem como trilhas alternativas. Estude a opção indicada na sua inscrição.</p>';
  }

  function renderSubjectLearning(subject) {
    const guide = LEARNING.subjectGuides[subject.id];
    if (!guide) return '<p class="subject-overview-empty">O guia desta matéria está sendo preparado.</p>';
    return '<section class="subject-overview">' +
      '<div class="eyebrow">Visão geral da disciplina</div>' +
      '<h2>O que a ' + escapeHtml(subject.name) + ' estuda?</h2>' +
      '<p class="subject-overview-lead">' + escapeHtml(guide.lead) + '</p>' +
      '<details class="subject-reading-detail"><summary>Origem, desenvolvimento e importância</summary>' +
        '<div><h3>Como essa área se desenvolveu</h3><p>' + escapeHtml(guide.origin) + '</p>' +
        '<h3>Por que esse conhecimento importa</h3><p>' + escapeHtml(guide.why) + '</p></div></details>' +
      '<details class="subject-reading-detail"><summary>Como funciona e quais são seus conceitos centrais</summary>' +
        '<div><p>' + escapeHtml(guide.how) + '</p><ol class="subject-concept-list">' +
        guide.core.map(item => '<li><strong>' + escapeHtml(item[0]) + '.</strong> ' + escapeHtml(item[1]) + '</li>').join("") +
        '</ol></div></details>' +
      '<details class="subject-reading-detail"><summary>Como estudar, aplicações e cuidados</summary>' +
        '<div><h3>Como estudar</h3><ol>' + guide.method.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</ol>' +
        '<h3>Aplicações</h3><ul>' + guide.applications.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</ul>' +
        '<h3>Erros de interpretação a evitar</h3><ul>' + guide.cautions.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</ul></div></details>' +
      '</section>';
  }

  function renderModuleLearning(subject, module) {
    const key = subject.id + "|" + module.title;
    const guide = LEARNING.moduleGuides[key];
    if (!guide) return "";
    return '<details class="module-reading-note"><summary>Sobre este módulo</summary><div>' +
      '<p><strong>O que reúne:</strong> ' + escapeHtml(guide.what) + '</p>' +
      '<p><strong>Por que estudar:</strong> ' + escapeHtml(guide.why) + '</p>' +
      '<p><strong>Como compreender:</strong> ' + escapeHtml(guide.how) + '</p>' +
      '</div></details>';
  }

  function renderFormulaGuides(topicId) {
    const formulas = LEARNING.formulas[topicId] || [];
    if (!formulas.length) return "";
    const refs = LEARNING.formulaRefs[topicId] || [];
    return '<section class="panel formula-origin-panel"><div class="eyebrow">Matemática por trás da fórmula</div><h2>De onde vem e como se constrói</h2>' +
      '<p class="formula-intro">Não memorize a expressão isoladamente. Entenda o problema que ela resolve, as ideias que a sustentam e as condições em que pode ser usada.</p>' +
      formulas.map((formula, formulaIndex) =>
        '<article class="formula-lesson"><div class="formula-lesson-head"><span class="pill">Relação ' + (formulaIndex + 1) + '</span><h3>' + escapeHtml(formula.name) + '</h3></div>' +
        '<div class="formula-equation"><span>Expressão</span>' + (window.UNEB_MATH_RENDERER ? window.UNEB_MATH_RENDERER.render(formula.equation) : '<code>' + escapeHtml(formula.equation) + '</code>') + '</div>' +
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
    const moduleGuide = LEARNING.moduleGuides[item.subject.id + "|" + item.module.title];
    const moduleContext = moduleGuide
      ? '<p class="chapter-module-context">Este assunto integra o módulo <strong>' + escapeHtml(item.module.title) + '</strong>: ' + escapeHtml(moduleGuide.what) + '</p>'
      : "";
    return moduleContext + renderFormulaGuides(item.id);
  }


  function renderTopicCoverageGuide(item) {
    const subjectGuide = LEARNING.subjectGuides[item.subject.id];
    const moduleGuide = LEARNING.moduleGuides[item.subject.id + "|" + item.module.title];
    if (!subjectGuide && !moduleGuide) return "";
    const focus = moduleGuide && Array.isArray(moduleGuide.focus)
      ? '<ul class="study-focus-list">' + moduleGuide.focus.map(point => '<li>' + escapeHtml(point) + '</li>').join("") + '</ul>'
      : "";
    const method = subjectGuide && Array.isArray(subjectGuide.method)
      ? '<ol class="study-method-list">' + subjectGuide.method.map(point => '<li>' + escapeHtml(point) + '</li>').join("") + '</ol>'
      : "";
    const cautions = subjectGuide && Array.isArray(subjectGuide.cautions)
      ? '<ul class="study-focus-list">' + subjectGuide.cautions.map(point => '<li>' + escapeHtml(point) + '</li>').join("") + '</ul>'
      : "";
    return '<section class="chapter-section topic-coverage-guide" id="guia-do-assunto">' +
      '<div class="chapter-eyebrow">Guia de aprendizagem do tópico</div><h2>' + escapeHtml(item.title) + '</h2>' +
      (subjectGuide && subjectGuide.lead ? '<p>' + escapeHtml(subjectGuide.lead) + '</p>' : '') +
      (moduleGuide && moduleGuide.what ? '<h3>O que estudar neste módulo</h3><p>' + escapeHtml(moduleGuide.what) + '</p>' : '') +
      (moduleGuide && moduleGuide.why ? '<h3>Por que esse conteúdo é estudado</h3><p>' + escapeHtml(moduleGuide.why) + '</p>' : '') +
      (moduleGuide && moduleGuide.how ? '<h3>Como compreender o conteúdo</h3><p>' + escapeHtml(moduleGuide.how) + '</p>' : '') +
      (focus ? '<h3>Pontos que merecem atenção</h3>' + focus : '') +
      (subjectGuide && subjectGuide.how ? '<h3>Como o conhecimento funciona na disciplina</h3><p>' + escapeHtml(subjectGuide.how) + '</p>' : '') +
      (method ? '<h3>Método para resolver questões</h3>' + method : '') +
      (cautions ? '<h3>Cuidados e confusões frequentes</h3>' + cautions : '') +
      '</section>' + renderTopicLearning(item);
  }


  function findStudyBookPage(subjectId, topicId) {
    const book = STUDY_BOOKS[subjectId];
    return book ? book.pages.findIndex(page => page.topics.some(topic => topic.id === topicId)) : -1;
  }
  function renderStudyBookPageBody(page, subject, currentTopicId) {
    const topicLinks = page.topics.length
      ? '<div class="study-book-topic-list"><strong>Assuntos do edital nesta página</strong><div>' +
        page.topics.map(topic => topic.id === currentTopicId
          ? '<span class="study-book-topic current">' + escapeHtml(topic.title) + '</span>'
          : '<button class="study-book-topic" data-action="open-topic" data-id="' + attr(topic.id) + '">' + escapeHtml(topic.title) + ' ↗</button>'
        ).join("") + '</div></div>' : "";
    return '<section class="study-book-page-content">' +
      '<div class="study-book-page-kicker">Página ' + page.number + ' de 10 · ' + escapeHtml(subject.area) + '</div>' +
      '<h2>' + escapeHtml(page.title) + '</h2>' +
      '<section class="study-book-section"><h3>Explicação resumida</h3><p>' + escapeHtml(page.explanation) + '</p></section>' +
      '<section class="study-book-example"><span>Exemplo comentado</span><p>' + escapeHtml(page.worked) + '</p></section>' +
      '<section class="study-book-section"><h3>Como pode aparecer na UNEB</h3><p>' + escapeHtml(page.examFocus) + '</p></section>' +
      '<section class="study-book-attention"><strong>Erro que você deve evitar</strong><p>' + escapeHtml(page.commonError) + '</p></section>' +
      '<details class="study-book-selfcheck"><summary>Confira se você entendeu</summary><div><strong>' + escapeHtml(page.question) + '</strong><p>' + escapeHtml(page.answer) + '</p></div></details>' +
      topicLinks + '</section>';
  }
  function renderStudyBook() {
    const subject = findSubject(selectedSubject), book = STUDY_BOOKS[selectedSubject];
    if (!subject || !book) { setView("subjects"); return; }
    selectedBookPage = Math.max(0, Math.min(9, Number(selectedBookPage) || 0));
    const page = book.pages[selectedBookPage];
    setBreadcrumb("Apostilas / " + subject.name + " / Página " + (selectedBookPage + 1));
    app.innerHTML = '<div class="study-book-reader">' +
      '<header class="study-book-heading"><div><div class="eyebrow">APOSTILA DE ESTUDO · EDITAL UNEB 2027</div><h1>' + escapeHtml(subject.name) + '</h1>' +
      '<p>Material resumido e explicativo em 10 páginas. Leia a explicação, acompanhe o exemplo, observe como o tema pode ser cobrado e abra a checagem de aprendizagem.</p></div>' +
      '<button class="button outline small" data-action="open-subject" data-id="' + attr(subject.id) + '">Voltar aos assuntos</button></header>' +
      '<div class="study-book-progress"><span>10 páginas de estudo</span><div class="progress-line"><span style="width:' + ((selectedBookPage + 1) * 10) + '%"></span></div><strong>' + (selectedBookPage + 1) + '/10</strong></div>' +
      '<nav class="study-book-page-nav" aria-label="Navegação das páginas">' +
      book.pages.map((item,index) => '<button class="' + (index === selectedBookPage ? "active" : "") + '" data-action="book-page" data-index="' + index + '" aria-label="Abrir página ' + (index + 1) + '">' + (index + 1) + '</button>').join("") +
      '</nav><article class="study-book-sheet">' + renderStudyBookPageBody(page,subject,null) + '</article>' +
      '<div class="study-book-bottom-nav"><button class="button secondary" data-action="book-page" data-index="' + Math.max(0,selectedBookPage-1) + '"' + (selectedBookPage===0?" disabled":"") + '>← Página anterior</button>' +
      '<span>Página ' + (selectedBookPage+1) + ' de 10</span>' +
      '<button class="button" data-action="book-page" data-index="' + Math.min(9,selectedBookPage+1) + '"' + (selectedBookPage===9?" disabled":"") + '>Próxima página →</button></div>' +
      '<p class="study-book-note">Os tópicos listados ao final de cada página correspondem ao programa do edital. Ao abrir um tópico, você verá a aula aprofundada existente ou a explicação correspondente desta apostila.</p></div>';
  }

  function renderSubject() {
    const subject = findSubject(selectedSubject);
    if (!subject) { setView("subjects"); return; }
    const stats = subjectStats(subject);
    setBreadcrumb("Matérias / " + subject.name);
    app.innerHTML =
      '<div class="subject-study-page">' +
      '<header class="subject-study-heading"><div><div class="eyebrow">' + escapeHtml(subject.area) + '</div><h1>' + escapeHtml(subject.name) + '</h1>' +
      '<p>' + escapeHtml(subject.description) + '</p></div>' +
      '<button class="button outline small" data-view="subjects">Todas as matérias</button></header>' +
      '<div class="subject-progress-compact"><span>' + stats.completed + ' de ' + stats.total + ' assuntos dominados</span><div class="progress-line"><span style="width:' + stats.percent + '%"></span></div></div>' +
      '<section class="study-book-launch"><div><div class="eyebrow">Material organizado</div><strong>Apostila resumida com 10 páginas</strong><p>Explicações, exemplos comentados, foco de prova e assuntos do edital em cada página.</p></div><button class="button" data-action="open-book" data-id="' + attr(subject.id) + '">Abrir apostila →</button></section>' +
      renderSubjectLearning(subject) +
      '<div class="subject-syllabus-heading"><div class="eyebrow">Programa de estudo</div><h2>Conteúdo da matéria</h2><p>Abra um módulo para ver os assuntos. Comece pelo primeiro ou escolha o ponto em que precisa de reforço.</p></div>' +
      '<div class="subject-module-list">' +
      subject.modules.map((module, index) => {
        const done = module.topics.filter(topic => state.progress[topic.id]?.completed).length;
        return '<details class="subject-module"' + (index === 0 ? ' open' : '') + '>' +
          '<summary><span class="module-order">' + String(index + 1).padStart(2, "0") + '</span>' +
          '<span class="module-summary-copy"><strong>' + escapeHtml(module.title) + '</strong><small>' + module.topics.length + ' assuntos · ' + done + ' dominados</small></span>' +
          '<span class="module-toggle" aria-hidden="true">＋</span></summary>' +
          '<div class="subject-module-body">' + renderModuleLearning(subject, module) +
          '<div class="topic-list">' + module.topics.map(topic => topicRow(topic, subject)).join("") + '</div></div></details>';
      }).join("") + '</div>' +
      '<p class="subject-footer-note">A organização dos módulos acompanha o conteúdo programático. A profundidade das aulas é ampliada progressivamente.</p>' +
      '</div>';
  }

  function topicRow(topic, subject) {
    const progress = state.progress[topic.id] || {};
    const lessonReady = !!DATA.lessons[topic.id];
    const pageIndex = findStudyBookPage(subject.id, topic.id);
    return '<button class="topic-row topic-row-button" data-action="open-topic" data-id="' + attr(topic.id) + '">' +
      '<span class="topic-row-index ' + (progress.completed ? "is-done" : "") + '">' + (progress.completed ? "✓" : "›") + '</span>' +
      '<span class="topic-copy"><strong>' + escapeHtml(topic.title) + '</strong>' +
      (lessonReady ? '<small>Aula aprofundada com questões</small>' : '<small>Guia do assunto + material de apoio · página ' + (pageIndex >= 0 ? pageIndex + 1 : "—") + '/10</small>') +
      '</span><span class="topic-row-arrow" aria-hidden="true">→</span></button>';
  }

  function renderTopic() {
    const item = findTopic(selectedTopic);
    if (!item) { setView("subjects"); return; }
    markStarted(item.id);
    const lesson = DATA.lessons[item.id];
    const intensiveLesson = Object.values(window.UNEB_INTENSIVE_TOPICS || {}).flat().find(chapter => chapter.id === item.id);
    const progress = state.progress[item.id] || {};
    const fav = state.favorites.includes(item.id);
    const youtubeQuery = encodeURIComponent(item.subject.name + " " + item.title + " aula vestibular");
    setBreadcrumb(item.subject.name + " / " + item.title);

    if (!lesson && intensiveLesson) {
      const formulas = (intensiveLesson.formulas || []).map(formula => '<div class="intensive-formula"><h3>' + escapeHtml(formula[0]) + '</h3><div class="intensive-equation">' + (window.UNEB_MATH_RENDERER ? window.UNEB_MATH_RENDERER.render(formula[1]) : escapeHtml(formula[1])) + '</div><p>' + escapeHtml(formula[2]) + '</p><p><strong>Por que funciona:</strong> ' + escapeHtml(formula[3]) + '</p></div>').join("");
      const concepts = intensiveLesson.explain.map((paragraph,index) => '<section class="concept-block"><div class="concept-number">' + String(index+1).padStart(2,"0") + '</div><div><p>' + escapeHtml(paragraph) + '</p></div></section>').join("");
      const examples = intensiveLesson.examples.map((example,index) => '<details class="worked-example"' + (index===0?' open':'') + '><summary><span class="worked-example-number">Exemplo ' + String(index+1).padStart(2,"0") + '</span><strong>' + escapeHtml(example[0]) + '</strong><span class="worked-example-open">Ver explicação</span></summary><div class="worked-example-body"><p><strong>Situação</strong> ' + escapeHtml(example[1]) + '</p><p><strong>Resolução explicada</strong> ' + escapeHtml(example[2]) + '</p></div></details>').join("");
      const questions = intensiveLesson.questions.map((question,index) => '<details class="intensive-check"><summary>Questão ' + (index+1) + ': ' + escapeHtml(question[0]) + '</summary><div><ol type="A">' + question[1].map(option => '<li>' + escapeHtml(option) + '</li>').join("") + '</ol><p><strong>Gabarito: ' + String.fromCharCode(65+question[2]) + '.</strong> ' + escapeHtml(question[3]) + '</p></div></details>').join("");
      const sources = (intensiveLesson.sources || []).map(source => '<li><a href="' + attr(source[1]) + '" target="_blank" rel="noopener">' + escapeHtml(source[0]) + ' ↗</a></li>').join("");
      app.innerHTML = '<div class="reading-page">' + topicHeader(item,fav,progress) + '<article class="reading-article"><header class="lesson-opening"><p class="lesson-intro">' + escapeHtml(intensiveLesson.intro) + '</p></header><section class="chapter-section"><h2>Conteúdo explicado</h2>' + concepts + '</section>' + (formulas ? '<section class="chapter-section"><h2>Fórmulas e raciocínio passo a passo</h2>' + formulas + '</section>' : '') + '<section class="chapter-section"><h2>Exemplos resolvidos de diferentes formas</h2>' + examples + '</section><section class="chapter-section"><h2>Questões para praticar</h2>' + questions + '</section>' + (sources ? '<section class="chapter-section"><h2>Provas anteriores para consultar</h2><p>As questões desta aula são autorais, inspiradas no estilo e nos assuntos recorrentes. Os cadernos oficiais estão disponíveis nestes links.</p><ul class="study-focus-list">' + sources + '</ul></section>' : '') + '</article></div>';
      return;
    }
    if (!lesson) {
      const book = STUDY_BOOKS[item.subject.id];
      const pageIndex = findStudyBookPage(item.subject.id,item.id);
      const bookPage = book && pageIndex >= 0 ? book.pages[pageIndex] : null;
      if (bookPage) {
        selectedBookPage = pageIndex;
        app.innerHTML = '<div class="reading-page">' + topicHeader(item,fav,progress) +
          '<article class="reading-article"><div class="study-book-inline-note">Este assunto do edital tem um guia de aprendizagem, contexto do módulo e material de apoio da disciplina.</div>' +
          renderTopicCoverageGuide(item) +
          renderStudyBookPageBody(bookPage,item.subject,item.id) +
          '<div class="chapter-end-actions"><button class="button secondary" data-action="open-book" data-id="' + attr(item.subject.id) + '">Abrir apostila completa</button>' +
          '<button class="button outline" data-action="mark-studied" data-id="' + attr(item.id) + '">' +
          (progress.studied ? "Atualizar registro de estudo" : "Registrar que estudei") + '</button></div></article></div>';
        return;
      }
      app.innerHTML = '<div class="reading-page">' + topicHeader(item,fav,progress) +
        '<article class="reading-article"><p>Não foi possível localizar uma página de apostila para este tópico.</p>' +
        resourceCards(item.subject.name,item.title,youtubeQuery) + '</article></div>';
      return;
    }

    const conceptHtml = (lesson.explanation || []).map((pair, index) =>
      '<section class="concept-block"><div class="concept-number">' + String(index + 1).padStart(2, "0") + '</div>' +
      '<div><h3>' + escapeHtml(pair[0]) + '</h3><p>' + escapeHtml(pair[1]) + '</p></div></section>'
    ).join("");
    const functionHtml = (lesson.howItWorks || []).map((pair, index) =>
      '<section class="concept-block"><div class="concept-number">' + String(index + 1).padStart(2, "0") + '</div>' +
      '<div><h3>' + escapeHtml(pair[0]) + '</h3><p>' + escapeHtml(pair[1]) + '</p></div></section>'
    ).join("");
    const examplesHtml = (lesson.examples || []).map((example, index) =>
      '<details class="worked-example"' + (index === 0 ? ' open' : '') + '>' +
      '<summary><span class="worked-example-number">Exemplo ' + String(index + 1).padStart(2, "0") + '</span>' +
      '<strong>' + escapeHtml(example[0]) + '</strong><span class="worked-example-open">Ver resolução</span></summary>' +
      '<div class="worked-example-body"><p><strong>Situação</strong>' + escapeHtml(example[1]) + '</p>' +
      '<p><strong>Resolução explicada</strong>' + escapeHtml(example[2]) + '</p></div></details>'
    ).join("");
    const flashcardsHtml = (lesson.flashcards || []).map((card, index) =>
      '<button class="reading-flashcard" data-action="flip-card" data-index="' + index + '" data-id="' + attr(item.id) + '">' +
      '<strong>' + escapeHtml(card[0]) + '</strong><span class="flash-answer" hidden>' + escapeHtml(card[1]) + '</span>' +
      '<small>Mostrar resposta</small></button>'
    ).join("");

    app.innerHTML = '<div class="reading-page">' + topicHeader(item, fav, progress) +
      '<article class="reading-article">' +
      '<header class="lesson-opening"><p class="lesson-intro">' + escapeHtml(lesson.intro) + '</p>' +
      '<div class="lesson-simple"><strong>Entenda primeiro</strong><p>' + escapeHtml(lesson.simple) + '</p></div></header>' +
      ((lesson.why || lesson.origin) ? '<section class="chapter-section" id="contexto"><div class="chapter-eyebrow">Contexto e propósito</div><h2>Por que esse conhecimento surgiu?</h2>' +
        (lesson.origin ? '<h3>Origem e desenvolvimento</h3><p>' + escapeHtml(lesson.origin) + '</p>' : '') +
        (lesson.why ? '<h3>Por que é importante</h3><p>' + escapeHtml(lesson.why) + '</p>' : '') + '</section>' : '') +
      (functionHtml ? '<section class="chapter-section" id="funcionamento"><div class="chapter-eyebrow">Funcionamento</div><h2>Como isso funciona</h2>' + functionHtml + '</section>' : '') +
      renderTopicLearning(item) +
      (conceptHtml ? '<section class="chapter-section" id="conceitos"><div class="chapter-eyebrow">Conteúdo principal</div><h2>Conceitos que você precisa compreender</h2>' + conceptHtml + '</section>' : '') +
      (lesson.formulas ? '<section class="chapter-section" id="formulas"><div class="chapter-eyebrow">Relações e expressões</div><h2>Fórmulas e como interpretá-las</h2>' +
        lesson.formulas.map(formula => '<div class="formula-reading-block"><h3>' + escapeHtml(formula.name) + '</h3><div class="formula-reading-equation">' + (window.UNEB_MATH_RENDERER ? window.UNEB_MATH_RENDERER.render(formula.expression) : escapeHtml(formula.expression)) + '</div>' +
          '<p>' + escapeHtml(formula.meaning) + '</p><p><strong>Como a relação é construída:</strong> ' + escapeHtml(formula.derivation) + '</p></div>').join("") + '</section>' : '') +
      (lesson.formulaDerivation ? '<section class="chapter-section"><h2>Dedução passo a passo</h2><p>' + escapeHtml(lesson.formulaDerivation) + '</p></section>' : '') +
      (examplesHtml ? '<section class="chapter-section" id="exemplos"><div class="chapter-eyebrow">Aplicação progressiva</div><h2>Exemplos resolvidos</h2>' +
        '<p class="chapter-section-lead">' + lesson.examples.length + ' situações para acompanhar o raciocínio. Abra cada exemplo para ler o enunciado e a resolução completa.</p>' + examplesHtml + '</section>' : '') +
      (lesson.summary?.length ? '<section class="chapter-section chapter-summary" id="resumo"><div class="chapter-eyebrow">Síntese</div><h2>O que você precisa guardar</h2><ul>' +
        lesson.summary.map(point => '<li>' + escapeHtml(point) + '</li>').join("") + '</ul></section>' : '') +
      (lesson.mistakes?.length ? '<details class="chapter-collapsible"><summary>Erros comuns e como evitá-los</summary><div><ul>' +
        lesson.mistakes.map(point => '<li>' + escapeHtml(point) + '</li>').join("") + '</ul></div></details>' : '') +
      ((lesson.examApproach || lesson.levels) ? '<details class="chapter-collapsible"><summary>Como este assunto pode aparecer no vestibular</summary><div>' +
        (lesson.examApproach ? '<p>' + escapeHtml(lesson.examApproach) + '</p>' : '') +
        (lesson.levels ? '<h3>Progressão de dificuldade</h3><ol>' + lesson.levels.map(level => '<li><strong>' + escapeHtml(level[0]) + ':</strong> ' + escapeHtml(level[1]) + '</li>').join("") + '</ol>' : '') +
        (lesson.connections ? '<p><strong>Assuntos relacionados:</strong> ' + lesson.connections.map(name => escapeHtml(name)).join(" · ") + '</p>' : '') +
        '</div></details>' : '') +
      (flashcardsHtml ? '<details class="chapter-collapsible"><summary>Revisar com flashcards (' + lesson.flashcards.length + ')</summary><div class="reading-flashcards">' + flashcardsHtml + '</div></details>' : '') +
      (lesson.sources?.length ? '<details class="chapter-collapsible"><summary>Fontes para aprofundar</summary><div><ul>' +
        lesson.sources.map(source => '<li><a href="' + attr(source[1]) + '" target="_blank" rel="noopener">' + escapeHtml(source[0]) + ' ↗</a></li>').join("") + '</ul></div></details>' : '') +
      '<section class="chapter-test"><div><div class="chapter-eyebrow">Hora de praticar</div><h2>Teste o que aprendeu</h2>' +
      '<p>' + lesson.questions.length + ' questões autorais com correção comentada. Meta de estudo: ' + state.targetScore + '%.</p></div>' +
      '<button class="button success" data-action="start-quiz" data-id="' + attr(item.id) + '">Iniciar teste</button></section>' +
      '<footer class="chapter-end-actions"><span>' + (progress.completed ? 'Assunto dominado em avaliação.' : progress.studied ? 'Leitura registrada.' : 'Registre a leitura após estudar.') + '</span>' +
      '<button class="button secondary" data-action="mark-studied" data-id="' + attr(item.id) + '">Marcar como estudado</button></footer>' +
      '</article></div>';
  }

  function topicHeader(item, fav, progress) {
    const lesson = DATA.lessons[item.id];
    return '<header class="reading-header">' +
      '<div class="reading-return"><button data-action="open-subject" data-id="' + attr(item.subject.id) + '">← Voltar para ' + escapeHtml(item.subject.name) + '</button>' +
      '<span>' + escapeHtml(item.module.title) + '</span></div>' +
      '<div class="reading-title-row"><div><div class="chapter-eyebrow">' + escapeHtml(item.subject.area) + ' · ' + (lesson ? "Aula aprofundada" : "Apostila resumida") + '</div>' +
      '<h1>' + escapeHtml(item.title) + '</h1></div>' +
      '<button class="reading-favorite" data-action="favorite" data-id="' + attr(item.id) + '">' + (fav ? "★ Salvo" : "☆ Salvar") + '</button></div>' +
      '</header>';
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

  function analyzeEssayText(theme, essayText) {
    const text = String(essayText || "").trim();
    const lines = text ? text.split(/\r?\n/).filter(line => line.trim()) : [];
    const paragraphs = text ? text.split(/\n\s*\n/).map(part => part.trim()).filter(Boolean) : [];
    const words = text.match(/[A-Za-zÀ-ÿ0-9]+(?:[-'][A-Za-zÀ-ÿ0-9]+)*/g) || [];
    const lower = text.toLocaleLowerCase("pt-BR");
    const stopWords = new Set(("para como mais muito muita muitas muitos uma umas uns um de da do das dos no na nos nas em por com sem que se ao aos à às o a os as e ou mas porque pois ser ter estar foi são é isso essa esse este esta esse sua seu suas seus eles elas entre sobre também já ainda quando onde qual quais pelo pela pelos pelas".split(/\s+/)));
    const themeWords = (String(theme || "").toLocaleLowerCase("pt-BR").match(/[a-zà-ÿ]{4,}/g) || [])
      .filter(word => !stopWords.has(word));
    const missingThemeWords = [...new Set(themeWords)].filter(word => !lower.includes(word));
    const connectors = ["além disso","por outro lado","contudo","entretanto","portanto","desse modo","assim","por conseguinte","uma vez que","visto que","em razão de","sob esse viés","nesse sentido","por exemplo","consequentemente","todavia","além do mais"];
    const connectorCount = connectors.reduce((sum, term) => sum + (lower.split(term).length - 1), 0);
    const evidenceTerms = ["segundo","conforme","de acordo com","pesquisa","levantamento","dado","dados","artigo","lei","constituição","obra","estudo","relatório","exemplo","pesquisador","historiador","filósofo"];
    const evidenceFound = evidenceTerms.filter(term => lower.includes(term));
    const thesisTerms = ["é necessário","é preciso","defendo","considera-se","torna-se evidente","é fundamental","deve ser","deve-se","constitui","representa um desafio","é um problema"];
    const thesisFound = thesisTerms.filter(term => lower.includes(term));
    const proposalTerms = ["deve","devem","precisa","precisam","cabe ao","cabe à","é necessário","por meio de","a fim de","para que","com o objetivo de","implementar","fortalecer","ampliar","garantir"];
    const lastParagraph = (paragraphs[paragraphs.length - 1] || lines.slice(-5).join(" ")).toLocaleLowerCase("pt-BR");
    const proposalFound = proposalTerms.filter(term => lastParagraph.includes(term));
    const frequencies = new Map();
    for (const word of words) {
      const token = word.toLocaleLowerCase("pt-BR");
      if (token.length < 5 || stopWords.has(token)) continue;
      frequencies.set(token, (frequencies.get(token) || 0) + 1);
    }
    const repeatedWords = [...frequencies.entries()].filter(([, count]) => count >= 4).sort((a,b) => b[1]-a[1]).slice(0,5);
    const feedback = [];
    if (lines.length < 20) feedback.push({kind:"attention",title:"Extensão abaixo do limite",detail:"O rascunho tem " + lines.length + " linhas digitadas. A UNEB 2027 estabelece de 20 a 30 linhas; desenvolva as ideias sem repetir conteúdo apenas para preencher espaço."});
    else if (lines.length > 30) feedback.push({kind:"attention",title:"Extensão acima do limite",detail:"O rascunho tem " + lines.length + " linhas digitadas. Revise repetições e priorize as informações que realmente sustentam sua tese."});
    else feedback.push({kind:"good",title:"Extensão dentro da faixa",detail:"O texto tem " + lines.length + " linhas digitadas, dentro da faixa de 20 a 30. A contagem real na folha pode variar com a letra e a diagramação."});
    if (paragraphs.length >= 3 && paragraphs.length <= 6) feedback.push({kind:"good",title:"Parágrafos identificados",detail:"Foram identificados " + paragraphs.length + " blocos de parágrafo separados por linha em branco. Confira se cada um tem uma função clara."});
    else feedback.push({kind:"attention",title:"Revise a divisão dos parágrafos",detail:"Foram identificados " + paragraphs.length + " blocos. Separe introdução, desenvolvimento e conclusão com uma linha em branco no editor e verifique se cada parágrafo desenvolve uma ideia central."});
    if (themeWords.length) {
      if (!missingThemeWords.length) feedback.push({kind:"good",title:"Vocabulário do tema aparece no texto",detail:"As principais palavras do tema informado aparecem no rascunho. Isso é apenas uma verificação lexical; não comprova, por si só, que o comando foi respondido."});
      else feedback.push({kind:"attention",title:"Confira a aderência ao recorte",detail:"Alguns termos centrais do tema não foram encontrados literalmente: " + missingThemeWords.slice(0,6).join(", ") + ". Eles podem estar expressos por sinônimos, mas confira se o texto discute todos os aspectos pedidos."});
    }
    if (thesisFound.length) feedback.push({kind:"good",title:"Há marcas linguísticas de posicionamento",detail:"O sistema encontrou expressões como " + thesisFound.slice(0,3).join(", ") + ". Leia a introdução e confirme se elas formam uma tese específica, discutível e ligada ao tema."});
    else feedback.push({kind:"attention",title:"Verifique se a tese está explícita",detail:"A busca não encontrou alguns marcadores comuns de posicionamento. Sua tese pode estar escrita de outra forma; confira se o leitor consegue identificar claramente o que você defende."});
    if (connectorCount >= 3) feedback.push({kind:"good",title:"Há conectores identificáveis",detail:"Foram encontrados " + connectorCount + " usos de conectores da lista de verificação. Confira se cada um expressa a relação lógica correta; quantidade não substitui coesão."});
    else feedback.push({kind:"attention",title:"Revise as relações entre as ideias",detail:"Poucos conectores da lista foram encontrados. Verifique se a relação entre causa, consequência, contraste, explicação e conclusão está clara. Não acrescente conectivos mecanicamente."});
    if (evidenceFound.length) feedback.push({kind:"good",title:"Existem marcas de sustentação",detail:"O texto contém referências como " + evidenceFound.slice(0,4).join(", ") + ". Verifique se cada dado, lei, obra ou exemplo é correto e realmente explica o argumento."});
    else feedback.push({kind:"attention",title:"Procure sustentar as afirmações",detail:"Não foram identificadas marcas explícitas de dados, fontes, exemplos ou repertório. Um argumento pode usar raciocínio próprio, mas precisa de explicação e sustentação suficiente."});
    if (proposalFound.length) feedback.push({kind:"good",title:"A conclusão contém marcas de encaminhamento",detail:"Foram encontradas expressões como " + proposalFound.slice(0,4).join(", ") + ". Verifique se o encaminhamento responde aos argumentos e é viável, específico e coerente."});
    else feedback.push({kind:"attention",title:"Revise a conclusão",detail:"A última parte não apresentou marcadores frequentes de encaminhamento. A UNEB avalia a capacidade de concluir com propostas coerentes; confira se seu fechamento responde ao problema discutido."});
    if (repeatedWords.length) feedback.push({kind:"attention",title:"Observe repetições lexicais",detail:"Palavras que aparecem quatro vezes ou mais: " + repeatedWords.map(([word,count]) => word + " (" + count + ")").join(", ") + ". Algumas repetições são necessárias; troque apenas as que prejudicam a fluidez."});
    else feedback.push({kind:"good",title:"Nenhuma repetição excessiva detectada por esta regra",detail:"A busca não encontrou palavras de conteúdo repetidas quatro vezes ou mais. Ainda revise retomadas, pronomes e sinônimos."});
    return {
      stats:{lines:lines.length,words:words.length,paragraphs:paragraphs.length,connectors:connectorCount,evidence:evidenceFound.length},
      feedback,
      limitations:"Este diagnóstico é local e heurístico: identifica sinais de estrutura e vocabulário, mas não compreende integralmente o sentido, não confirma fatos, não corrige ortografia como um revisor humano e não atribui nota oficial."
    };
  }

  function renderCompleteEssayModel() {
    const models = DATA.essayModels || [];
    if (!models.length) return "";
    const model = models.find(item => item.id === selectedEssayModel) || models[0];
    const selector = '<label class="essay-model-select-label" for="essayModelSelect">Escolha uma redação completa para ler</label>' +
      '<select class="essay-model-select" id="essayModelSelect" aria-label="Selecionar redação completa">' +
      models.map((item,index) => '<option value="' + attr(item.id) + '"' + (item.id === model.id ? " selected" : "") + '>' +
        String(index + 1).padStart(2,"0") + " · " + escapeHtml(item.title) + '</option>').join("") +
      '</select><p class="essay-model-count">' + models.length + ' redações completas disponíveis dentro do site.</p>';
    const completeText = model.paragraphs.map((paragraph,index) => {
      const safeText = escapeHtml(paragraph.text);
      const safeHighlight = escapeHtml(paragraph.highlight);
      const markedText = safeHighlight && safeText.includes(safeHighlight)
        ? safeText.replace(safeHighlight,'<mark class="essay-integral-highlight">' + safeHighlight + '</mark>')
        : safeText;
      return '<section class="essay-integral-paragraph"><div class="essay-paragraph-label">' +
        escapeHtml(paragraph.label) + '</div><p>' + markedText + '</p></section>';
    }).join("");
    const analysis = model.paragraphs.map((paragraph,index) =>
      '<article class="essay-paragraph-analysis"><div class="essay-paragraph-analysis-heading"><span>' + String(index+1).padStart(2,"0") +
      '</span><h4>' + escapeHtml(paragraph.label) + '</h4></div>' +
      '<p><strong>Trecho em destaque:</strong> “' + escapeHtml(paragraph.highlight) + '”</p>' +
      '<p><strong>O que esse parágrafo faz:</strong> ' + escapeHtml(paragraph.comment) + '</p>' +
      '<p><strong>Como poderia melhorar:</strong> ' + escapeHtml(paragraph.improve) + '</p></article>'
    ).join("");
    return '<section class="essay-reading-block essay-complete-model-section" id="essay-full-model">' +
      '<div class="eyebrow">Biblioteca interna · textos completos</div><h2>30 redações completas para ler dentro do site</h2>' +
      '<p class="essay-section-lead">Todos os textos abaixo são modelos autorais de estudo. Selecione um tema, leia a redação inteira e depois abra a análise parágrafo por parágrafo. Eles não são redações reais de candidatos nem recebem nota fictícia.</p>' +
      '<div class="essay-model-choices">' + selector + '</div>' +
      '<div class="essay-integral-card"><div class="essay-integral-header"><span class="pill">Modelo autoral de estudo</span>' +
      '<h3>' + escapeHtml(model.title) + '</h3><p><strong>Proposta:</strong> ' + escapeHtml(model.theme) + '</p></div>' +
      '<div class="essay-integral-body">' + completeText + '</div></div>' +
      '<div class="essay-before-analysis"><strong>Antes de consultar a análise</strong><p>Você consegue localizar a tese? Quais são os dois argumentos? Que explicações e exemplos sustentam cada um? Como a conclusão responde ao desenvolvimento?</p></div>' +
      '<details class="essay-full-analysis"><summary>Agora, veja a explicação completa, parágrafo por parágrafo</summary><div class="essay-analysis-content">' +
      '<div class="essay-analysis-overview"><h3>Projeto de texto</h3><p><strong>Tese:</strong> ' + escapeHtml(model.thesis) + '</p><p><strong>Abordagem:</strong> ' + escapeHtml(model.strategy) + '</p></div>' +
      '<div class="essay-paragraph-analysis-list">' + analysis + '</div>' +
      '<div class="essay-analysis-conclusion"><h3>O que aprender com esse modelo</h3><ol><li>Leia o comando antes de escolher repertório.</li><li>Faça a tese anunciar os caminhos que realmente serão desenvolvidos.</li><li>Explique a relação de causa e consequência; não apenas liste problemas.</li><li>Use evidências e exemplos para sustentar o raciocínio, não para enfeitar o texto.</li><li>Conclua respondendo aos argumentos que você apresentou.</li></ol></div>' +
      '</div></details></section>';
  }

  function renderEssayReview(review) {
    if (!review) return "";
    const stats = review.analysis.stats;
    const savedScores = review.rubricScores || [0,0,0,0];
    const rubric = DATA.essayWorkshop.examContract.rubric;
    const feedback = review.analysis.feedback.map(item =>
      '<article class="essay-feedback-item ' + (item.kind === "good" ? "is-good" : "is-attention") + '">' +
      '<strong>' + escapeHtml(item.title) + '</strong><p>' + escapeHtml(item.detail) + '</p></article>'
    ).join("");
    const scoreBlock = review.rubricTotal === undefined ? "" :
      '<div class="essay-score-result"><span>Sua autoavaliação orientativa</span><strong>' + review.rubricTotal.toFixed(1).replace(".", ",") + ' / 10,0</strong><small>Nota preenchida por você; não é uma nota automática nem oficial.</small></div>';
    return '<section class="essay-review-panel" id="essay-review-result"><div class="eyebrow">Relatório do rascunho</div>' +
      '<h2>' + escapeHtml(review.title) + '</h2>' +
      '<div class="essay-review-stats"><div><strong>' + stats.lines + '</strong><span>linhas digitadas</span></div><div><strong>' + stats.words + '</strong><span>palavras</span></div><div><strong>' + stats.paragraphs + '</strong><span>parágrafos detectados</span></div><div><strong>' + stats.connectors + '</strong><span>conectores encontrados</span></div></div>' +
      '<h3>O que merece sua atenção</h3><div class="essay-feedback-list">' + feedback + '</div>' +
      '<div class="essay-limitation-note">' + escapeHtml(review.analysis.limitations) + '</div>' +
      '<details class="essay-self-rubric"><summary>Preencher minha autoavaliação pelo barema da UNEB</summary><div class="essay-rubric-inputs">' +
      rubric.map((item,index) => '<label><span><strong>' + escapeHtml(item[0]) + '</strong><small>Máximo: ' + item[1].toFixed(1).replace(".",",") + '</small></span><input type="number" id="essay-rubric-' + index + '" min="0" max="' + item[1] + '" step="0.5" value="' + (Number(savedScores[index]) || 0) + '"></label>').join("") +
      '</div><button class="button essay-score-button" data-action="score-essay">Somar minha autoavaliação</button>' + scoreBlock + '</details></section>';
  }

  function renderEssay() {
    setBreadcrumb("Estudar / Redação");
    const workshop = DATA.essayWorkshop;
    const library = DATA.essayLibrary || { essays: [], sourceUrl: "", sourceNote: "" };
    const rubric = workshop.examContract.rubric;
    const selectedType = workshop.types.find(item => item.id === selectedEssayFormat) || workshop.types[0];
    const perspective = workshop.perspectives.find(item => item.id === selectedEssayPerspective) || workshop.perspectives[0];
    const typeCards = workshop.types.map(item =>
      '<button class="essay-type-card ' + (item.id === selectedType.id ? "active" : "") + '" data-action="essay-format" data-id="' + attr(item.id) + '">' +
      '<span class="essay-type-kicker">' + (item.id === "dissertativo" ? "FORMATO PRIORITÁRIO" : "CONHECIMENTO TEXTUAL") + '</span>' +
      '<strong>' + escapeHtml(item.name) + '</strong><span>' + escapeHtml(item.role) + '</span></button>'
    ).join("");
    const typeDetails = '<section class="essay-reading-block essay-detail"><div class="eyebrow">Tipo textual selecionado</div><h2>' + escapeHtml(selectedType.name) + '</h2>' +
      '<p>' + escapeHtml(selectedType.purpose) + '</p><ol class="essay-steps">' +
      selectedType.structure.map(item => '<li>' + escapeHtml(item) + '</li>').join("") +
      '</ol><div class="essay-note"><strong>Exemplo de aplicação:</strong> ' + escapeHtml(selectedType.example) + '<p><strong>Perspectiva:</strong> ' + escapeHtml(selectedType.perspective) + '</p></div></section>';
    const perspectiveButtons = workshop.perspectives.map(item =>
      '<button class="filter-chip ' + (item.id === perspective.id ? "active" : "") + '" data-action="essay-perspective" data-id="' + attr(item.id) + '">' + escapeHtml(item.name) + '</button>'
    ).join("");
    const lineStudy = workshop.lineModel.paragraphs.map((paragraph, paragraphIndex) =>
      '<details class="essay-model-paragraph"><summary><span class="line-number">0' + (paragraphIndex + 1) + '</span><strong>' + escapeHtml(paragraph.label) + '</strong><small>' + paragraph.lines.length + ' linhas · analisar</small></summary><div>' +
      paragraph.lines.map((line, lineIndex) => {
        const number = workshop.lineModel.paragraphs.slice(0, paragraphIndex).reduce((sum, previous) => sum + previous.lines.length, 0) + lineIndex + 1;
        return '<details class="line-study"><summary><span class="line-number">' + String(number).padStart(2, "0") + '</span><span class="line-text">' + escapeHtml(line[0]) + '</span><span class="line-open">Ver comentário</span></summary>' +
          '<div class="line-analysis"><strong>Função e intenção</strong><p>' + escapeHtml(line[1]) + '</p></div></details>';
      }).join("") + '</div></details>'
    ).join("");
    const essayCards = library.essays.map((essay,index) =>
      '<details class="essay-reference-card" data-year="' + essay.year + '" data-search="' + attr((essay.author + " " + essay.theme + " " + essay.repertoire + " " + essay.opening + " " + essay.strength + " " + essay.studyQuestion + " " + essay.watchOut + " " + essay.analysisFocus + " " + essay.howToImprove).toLocaleLowerCase("pt-BR")) + '">' +
      '<summary><span class="essay-reference-number">' + String(index + 1).padStart(2,"0") + '</span><span class="essay-reference-main"><strong>' + escapeHtml(essay.author) + '</strong><small>ENEM ' + essay.year + ' · ' + escapeHtml(essay.repertoire) + '</small></span><span class="essay-reference-score">1000 ENEM</span></summary>' +
      '<div class="essay-reference-body"><p class="essay-reference-theme"><strong>Tema:</strong> ' + escapeHtml(essay.theme) + '</p>' +
      '<a class="essay-original-first-link" href="' + attr(essay.url) + '" target="_blank" rel="noopener">1. Ler a redação integral original ↗</a>' +
      '<div class="essay-reference-analysis"><div class="eyebrow">Depois da leitura · análise didática</div>' +
      '<p><strong>Abordagem de abertura:</strong> ' + escapeHtml(essay.opening) + '</p>' +
      '<p><strong>O que observar:</strong> ' + escapeHtml(essay.strength) + '</p>' +
      '<p class="essay-highlight-note"><strong>Elemento em destaque:</strong> ' + escapeHtml(essay.analysisFocus) + '</p>' +
      '<p><strong>Pergunta de análise:</strong> ' + escapeHtml(essay.studyQuestion) + '</p>' +
      '<p class="essay-reference-improvement"><strong>Como você poderia melhorar esse caminho:</strong> ' + escapeHtml(essay.howToImprove) + '</p>' +
      '<p class="essay-reference-caution"><strong>Cuidado ao adaptar:</strong> ' + escapeHtml(essay.watchOut) + '</p></div></div></details>'
    ).join("");
    const drafts = state.essayDrafts.length ? '<section class="essay-reading-block"><h2>Seus rascunhos guardados</h2>' +
      state.essayDrafts.slice().reverse().map((draft,index) => {
        const originalIndex = state.essayDrafts.length - 1 - index;
        return '<div class="essay-draft-row"><div><strong>' + escapeHtml(draft.title) + '</strong><small>' + new Date(draft.updatedAt).toLocaleString("pt-BR") + ' · ' + draft.text.length + ' caracteres</small></div><button class="button outline small" data-action="load-essay" data-index="' + originalIndex + '">Abrir</button></div>';
      }).join("") + '</section>' : "";
    const lastReview = state.essayReviews?.[0] || null;
    const reviewHtml = renderEssayReview(lastReview);
    const reviewFilter = '<div class="essay-library-tools"><input id="essayLibrarySearch" type="search" placeholder="Buscar por autor, tema ou repertório..." aria-label="Buscar redação">' +
      '<select id="essayLibraryYear" aria-label="Filtrar por ano"><option>Todos</option><option>2023</option><option>2022</option><option>2021</option><option>2019</option></select>' +
      '<span id="essayLibraryCount">' + library.essays.length + ' redações</span></div>';

    app.innerHTML = '<div class="essay-page">' +
      '<header class="essay-page-heading"><div><div class="eyebrow">Oficina de escrita e argumentação</div><h1>Aprenda a pensar, planejar e escrever.</h1>' +
      '<p>Estude redações reais de alto desempenho, compreenda como os argumentos são construídos e desenvolva um texto próprio para qualquer tema — sem depender de fórmulas decoradas.</p></div>' +
      '<div class="essay-heading-meta"><strong>' + (DATA.essayModels || []).length + '</strong><span>redações completas<br>dentro do site</span></div></header>' +
      '<nav class="essay-section-nav" aria-label="Seções da oficina"><a href="#essay-method">Método</a><a href="#essay-types">Tipos de texto</a><a href="#essay-full-model">Redação completa</a><a href="#essay-library">30 referências</a><a href="#essay-model">Modelo linha a linha</a><a href="#essay-practice">Treinar e corrigir</a></nav>' +

      '<section class="essay-exam-contract" id="essay-exam"><div class="eyebrow">O que vale na sua prova</div><h2>A redação da UNEB tem um barema próprio.</h2>' +
      '<p>O Vestibular UNEB 2027 avalia a redação de 0 a 10 pontos. Use os quatro critérios oficiais como guia principal da sua escrita e revisão.</p>' +
      '<div class="essay-rubric-grid">' + rubric.map(item => '<div class="essay-rubric-card"><strong>' + item[1].toFixed(1).replace(".",",") + '</strong><span>' + escapeHtml(item[0]) + '</span></div>').join("") + '</div>' +
      '<div class="essay-exam-rules"><p><strong>Extensão:</strong> 20 a 30 linhas.</p><p><strong>Risco de nota zero:</strong> fuga ao tema, texto pré-fabricado, verso, ilegibilidade e outras situações descritas no edital.</p><p><strong>Regra de ouro:</strong> responda exatamente ao comando; não tente encaixar uma redação memorizada.</p></div>' +
      '<a href="https://editais.uneb.br/edital_082_2026" target="_blank" rel="noopener">Consultar Edital UNEB 2027 ↗</a></section>' +

      renderCompleteEssayModel() +

      '<section class="essay-reading-block" id="essay-method"><div class="eyebrow">Método transferível</div><h2>Como começar uma redação sobre qualquer tema</h2>' +
      '<p class="essay-section-lead">O segredo não é decorar uma introdução. É transformar o comando em uma pergunta, responder com uma tese e provar essa tese em etapas.</p>' +
      '<div class="essay-method-list">' +
      '<details open><summary><span>01</span><strong>Leia o tema e descubra o recorte</strong></summary><div><p>Separe o assunto geral do que a proposta realmente pergunta. Marque o grupo social, o lugar, o período, o problema e o verbo do comando: discutir, analisar, explicar, avaliar ou propor.</p><p><strong>Perguntas:</strong> Sobre quem? Onde? Qual aspecto? O comando quer causas, consequências, desafios, importância, soluções ou uma combinação?</p></div></details>' +
      '<details><summary><span>02</span><strong>Converta o comando em uma pergunta central</strong></summary><div><p>Exemplo de tema amplo: “acesso à leitura”. Pergunta possível: “Quais fatores impedem que pessoas de diferentes territórios tenham acesso contínuo a livros e bibliotecas?” A pergunta dá direção ao texto.</p></div></details>' +
      '<details><summary><span>03</span><strong>Escolha uma tese que responda ao recorte</strong></summary><div><p>A tese precisa apresentar uma posição, não apenas repetir o tema. Exemplo: “A desigualdade de acesso à leitura decorre da distribuição territorial insuficiente de bibliotecas e da ausência de políticas contínuas de mediação”.</p><p>Essa tese anuncia dois eixos que podem ser desenvolvidos separadamente.</p></div></details>' +
      '<details><summary><span>04</span><strong>Escolha dois argumentos diferentes, mas conectados</strong></summary><div><p>Use ângulos que ajudem a explicar o problema: histórico, institucional, educacional, econômico, cultural, tecnológico, ambiental ou territorial. Evite dois parágrafos que repetem a mesma causa com palavras diferentes.</p></div></details>' +
      '<details><summary><span>05</span><strong>Construa cada parágrafo por raciocínio</strong></summary><div><p><strong>Afirmação:</strong> apresente a ideia central. <strong>Explicação:</strong> mostre o mecanismo e por que ocorre. <strong>Sustentação:</strong> use dado confiável, fato histórico, conceito, obra ou exemplo. <strong>Análise:</strong> explique o que a evidência demonstra. <strong>Vínculo:</strong> conecte o parágrafo à tese.</p></div></details>' +
      '<details><summary><span>06</span><strong>Conclua respondendo ao que foi discutido</strong></summary><div><p>A conclusão precisa fechar a linha de raciocínio e, quando pertinente ao tema, apresentar propostas coerentes com as causas analisadas. Diga quem pode agir, o que deve fazer e como isso responde ao problema. Não acrescente uma solução desconectada dos argumentos.</p></div></details>' +
      '</div></section>' +

      '<section class="essay-reading-block" id="essay-argumentation"><div class="eyebrow">Explicar, expor e argumentar</div><h2>Qual é a diferença entre os modos de escrever?</h2>' +
      '<div class="essay-comparison-list">' +
      '<article><h3>Argumentar</h3><p>Defender uma tese discutível. Você assume uma posição, apresenta razões, explica relações, seleciona evidências e mostra por que elas sustentam sua conclusão.</p><strong>Estrutura do raciocínio:</strong><p>tese → argumento → explicação → evidência ou exemplo → análise → vínculo com a tese.</p></article>' +
      '<article><h3>Explicar</h3><p>Tornar um processo compreensível. Você define o fenômeno, mostra como funciona, identifica causas, etapas e consequências. A explicação pode aparecer dentro de um texto argumentativo para sustentar uma afirmação.</p><strong>Estrutura do raciocínio:</strong><p>fenômeno → definição → mecanismo → causa e consequência → exemplo → síntese.</p></article>' +
      '<article><h3>Expor</h3><p>Organizar informações com clareza, sem necessariamente defender uma posição. É útil para apresentar conceitos, classificações, dados e contexto. Se o comando exigir posicionamento, acrescente uma tese.</p></article>' +
      '<article><h3>Narrar, descrever e instruir</h3><p>Narrar é organizar acontecimentos; descrever é caracterizar; instruir é orientar ações. Esses modos podem aparecer em exemplos ou gêneros, mas não substituem o texto solicitado pelo comando da prova.</p></article>' +
      '</div></section>' +

      '<section class="essay-reading-block" id="essay-types"><div class="eyebrow">Tipos textuais e gêneros</div><h2>Conheça diferentes formas de organizar um texto</h2>' +
      '<div class="essay-type-grid">' + typeCards + '</div>' + typeDetails +
      '<details class="essay-method-detail"><summary>Perspectivas para desenvolver um argumento</summary><div><p>O mesmo tema pode ser examinado por mais de um ângulo. Escolha uma perspectiva que consiga demonstrar.</p><div class="filter-row">' + perspectiveButtons + '</div>' +
      '<div class="perspective-panel"><h3>' + escapeHtml(perspective.name) + '</h3><p><strong>Pergunta orientadora:</strong> ' + escapeHtml(perspective.question) + '</p><p><strong>Tese possível:</strong> ' + escapeHtml(perspective.thesis) + '</p><h4>Linhas de argumentação</h4><ol>' + perspective.arguments.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</ol><p><strong>Cuidado:</strong> ' + escapeHtml(perspective.caution) + '</p></div></div></details>' +
      '<details class="essay-method-detail"><summary>Gêneros textuais e quando aparecem</summary><div class="essay-genre-grid">' + workshop.genres.map(genre => '<article class="essay-genre-card"><strong>' + escapeHtml(genre.name) + '</strong><p>' + escapeHtml(genre.detail) + '</p><span>' + escapeHtml(genre.use) + '</span></article>').join("") + '</div></details>' +
      '<details class="essay-method-detail"><summary>Quatro maneiras de abrir uma introdução sem decorar modelo</summary><div class="intro-alternative-grid">' + workshop.introductionAlternatives.map(item => '<article class="intro-alternative"><span class="pill">' + escapeHtml(item.perspective) + '</span><p>' + escapeHtml(item.text) + '</p><small>' + escapeHtml(item.explanation) + '</small></article>').join("") + '</div></details>' +
      '</section>' +

      '<section class="essay-reading-block" id="essay-library"><div class="eyebrow">Biblioteca de textos reais</div><h2>30 redações de nota 1000 para analisar</h2>' +
      '<p class="essay-section-lead">São textos de participantes do ENEM divulgados nas cartilhas do INEP, com comentários de avaliação em suas fontes. Use-os para estudar repertório, tese, seleção de argumentos, coesão e conclusão. Eles não foram avaliados pelo barema da UNEB.</p>' +
      reviewFilter + '<div class="essay-reference-list">' + essayCards + '</div>' +
      '<p class="essay-library-source">' + escapeHtml(library.sourceNote) + ' <a href="' + attr(library.sourceUrl) + '" target="_blank" rel="noopener">Ver a coleção e suas fontes ↗</a></p></section>' +

      '<section class="essay-reading-block" id="essay-model"><div class="eyebrow">Modelo autoral comentado</div><h2>Como cada parte contribui para a redação</h2>' +
      '<p>' + escapeHtml(workshop.lineModel.theme) + '</p><p class="essay-section-lead">' + escapeHtml(workshop.lineModel.note) + '</p>' +
      '<div class="essay-model-list">' + lineStudy + '</div></section>' +

      '<section class="essay-practice-area" id="essay-practice"><div class="eyebrow">Seu laboratório de escrita</div><h2>Escreva, revise e acompanhe suas melhorias</h2>' +
      '<p>Escolha um tema, escreva o texto e rode o diagnóstico local. Ele confere sinais de estrutura e vocabulário; não substitui uma leitura semântica feita por professor ou corretor.</p>' +
      '<label class="field-label" for="essayTitle">Tema e comando da proposta</label><input id="essayTitle" class="essay-input" value="' + attr(essayWorkingDraft.title) + '" placeholder="Cole ou resuma aqui o tema e o que a proposta pede">' +
      '<label class="field-label" for="essayText">Sua redação</label><textarea id="essayText" class="essay-editor" rows="18" placeholder="Escreva sua introdução, desenvolva os argumentos e conclua..." >' + escapeHtml(essayWorkingDraft.text) + '</textarea>' +
      '<div class="essay-editor-footer"><span id="essayLineInfo" class="line-counter">0 linhas digitadas · meta: 20–30</span><span id="essayWordInfo" class="word-counter">0 palavras</span></div>' +
      '<div class="essay-editor-actions"><button class="button" data-action="analyze-essay">Analisar meu rascunho</button><button class="button secondary" data-action="save-essay">Salvar rascunho</button><button class="button outline" data-action="clear-essay">Limpar</button></div>' +
      '<div class="essay-correction-criteria"><h3>O que vou conferir na revisão</h3><ul><li>Se a tese responde ao tema e ao comando.</li><li>Se os argumentos são diferentes, explicados e sustentados.</li><li>Se os repertórios são pertinentes e interpretados.</li><li>Se a conclusão decorre do que foi discutido.</li><li>Se a escrita formal, a pontuação e a coesão favorecem a clareza.</li></ul></div>' +
      '</section>' + reviewHtml + drafts +
      '<p class="essay-final-note">A oficina reúne ferramentas de estudo e diagnóstico. Uma nota oficial só pode ser atribuída pela banca competente; a análise local não substitui uma correção humana completa.</p>' +
      '</div>';
    updateEssayCounters();
    filterEssayCards();
  }

  function filterEssayCards() {
    const input = document.getElementById("essayLibrarySearch");
    const yearSelect = document.getElementById("essayLibraryYear");
    if (!input || !yearSelect) return;
    const query = input.value.trim().toLocaleLowerCase("pt-BR");
    const year = yearSelect.value;
    const cards = [...document.querySelectorAll(".essay-reference-card")];
    let visible = 0;
    cards.forEach(card => {
      const matchesYear = year === "Todos" || card.dataset.year === year;
      const matchesText = !query || card.dataset.search.includes(query);
      card.hidden = !(matchesYear && matchesText);
      if (!card.hidden) visible++;
    });
    const count = document.getElementById("essayLibraryCount");
    if (count) count.textContent = visible + " de " + cards.length + " redações";
  }

  function analyzeEssayDraft() {
    const title = document.getElementById("essayTitle")?.value.trim() || "Redação sem tema informado";
    const text = document.getElementById("essayText")?.value.trim() || "";
    if (text.length < 40) {
      showToast("Escreva mais do texto antes de analisar.");
      return;
    }
    essayWorkingDraft = { title, text };
    const review = { title, text, updatedAt: new Date().toISOString(), analysis: analyzeEssayText(title, text) };
    state.essayReviews = [review, ...(state.essayReviews || []).filter(item => item.title !== title || item.text !== text)].slice(0,10);
    saveState();
    renderEssay();
    document.getElementById("essay-review-result")?.scrollIntoView({ behavior:"smooth", block:"start" });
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
    closeSidebarOnMobile();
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
    closeSidebarOnMobile();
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

    if (action === "toggle-intensive") {
      state.intensiveCompleted = Array.isArray(state.intensiveCompleted) ? state.intensiveCompleted : [];
      state.intensiveCompleted = state.intensiveCompleted.includes(id)
        ? state.intensiveCompleted.filter(item => item !== id)
        : [...state.intensiveCompleted, id];
      saveState(); renderIntensive();
    } else if (action === "reset-intensive") {
      state.intensiveCompleted = [];
      saveState(); renderIntensive();
    } else if (action === "open-book") {
      selectedSubject = id; selectedBookPage = 0; view = "book"; quiz = null;
      closeSidebarOnMobile(); render();
    } else if (action === "book-page") {
      selectedBookPage = Math.max(0, Math.min(9, Number(button.dataset.index) || 0));
      renderStudyBook();
    } else if (action === "open-subject") openSubject(id);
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
    } else if (action === "essay-model-select") {
      selectedEssayModel = button.dataset.id || "care-work";
      renderEssay();
      document.getElementById("essay-full-model")?.scrollIntoView({ behavior:"smooth", block:"start" });
    } else if (action === "analyze-essay") {
      analyzeEssayDraft();
    } else if (action === "score-essay") {
      const review = state.essayReviews?.[0];
      if (!review) return;
      const limits = DATA.essayWorkshop.examContract.rubric.map(item => item[1]);
      const scores = limits.map((limit,index) => {
        const value = Number(document.getElementById("essay-rubric-" + index)?.value || 0);
        return Math.max(0, Math.min(limit, Number.isFinite(value) ? value : 0));
      });
      review.rubricScores = scores;
      review.rubricTotal = Number(scores.reduce((sum,value)=>sum+value,0).toFixed(1));
      saveState();
      renderEssay();
      showToast("Autoavaliação somada. A nota é orientativa e preenchida por você.");
    } else if (action === "save-essay") {
      const title = document.getElementById("essayTitle")?.value.trim();
      const text = document.getElementById("essayText")?.value.trim();
      if (!title || !text) { showToast("Informe o tema e escreva seu rascunho antes de salvar."); return; }
      essayWorkingDraft = { title, text };
      const draft = { title, text, updatedAt: new Date().toISOString() };
      const existing = state.essayDrafts.findIndex(item => item.title === title && item.text === text);
      if (existing >= 0) state.essayDrafts[existing] = draft;
      else state.essayDrafts.push(draft);
      saveState(); showToast("Rascunho salvo neste navegador."); renderEssay();
    } else if (action === "clear-essay") {
      essayWorkingDraft = { title: "", text: "" };
      renderEssay();
    } else if (action === "load-essay") {
      const draft = state.essayDrafts[Number(button.dataset.index)];
      if (draft) {
        essayWorkingDraft = { title: draft.title, text: draft.text };
        renderEssay();
        document.getElementById("essay-practice")?.scrollIntoView({ behavior:"smooth", block:"start" });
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
    } else if (target.id === "essayLibraryYear") {
      essayReviewFilterYear = target.value;
      filterEssayCards();
    } else if (target.id === "essayModelSelect") {
      selectedEssayModel = target.value;
      renderEssay();
      document.getElementById("essay-full-model")?.scrollIntoView({ behavior:"smooth", block:"start" });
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
    const target = event.target;
    if (!target) return;
    if (target.id === "essayText") {
      essayWorkingDraft.text = target.value;
      updateEssayCounters();
    } else if (target.id === "essayTitle") {
      essayWorkingDraft.title = target.value;
    } else if (target.id === "essayLibrarySearch") {
      filterEssayCards();
    }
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
  menuToggle?.addEventListener("click", toggleSidebar);
  sidebarBackdrop?.addEventListener("click", () => setSidebarOpen(false));
  document.addEventListener("keydown", event => { if (event.key === "Escape") setSidebarOpen(false); });
  window.addEventListener("resize", () => { if (!isMobileLayout()) setSidebarOpen(!appShell.classList.contains("sidebar-hidden")); else { sidebar.classList.remove("open"); sidebarBackdrop?.classList.remove("visible"); } });
  document.getElementById("exportButton")?.addEventListener("click", exportData);

  setSidebarOpen(!isMobileLayout());
  render();
})();