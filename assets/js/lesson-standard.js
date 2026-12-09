(function () {
  "use strict";
  const D = window.UNEB_STUDY_DATA;

  function chapter(data) {
    return {
      time: "60–90 min",
      simple: data.simple || ("Em palavras simples: " + data.intro.split(".")[0] + "."),
      goals: ["Definir os conceitos com precisão", "Explicar como o assunto funciona e por que é importante", "Aplicar o conhecimento em exemplos novos", "Justificar respostas com evidências e raciocínio"],
      prerequisites: ["Leia o enunciado com atenção", "Registre palavras desconhecidas", "Tente explicar o assunto sem consultar o texto ao terminar"],
      levels: [
        ["1. Fundamento", "Entenda a ideia central com linguagem simples e exemplos do cotidiano."],
        ["2. Construção", "Conheça os termos técnicos, as partes do fenômeno e as relações entre elas."],
        ["3. Aplicação", "Resolva situações diferentes e justifique cada decisão."],
        ["4. Vestibular", "Interprete fontes, gráficos ou situações-problema e compare alternativas plausíveis."]
      ],
      questions: [],
      ...data
    };
  }

  const lessons = {
    "port-text-tipologias": chapter({
      title: "Tipologias textuais: como reconhecer a intenção e a organização de um texto",
      intro: "Tipologia textual é uma maneira de classificar a organização predominante de um texto. Na leitura de vestibular, reconhecer se um trecho narra, descreve, explica, argumenta ou orienta ajuda a compreender o objetivo do autor. Um mesmo gênero pode misturar várias tipologias.",
      why: "Essa classificação foi desenvolvida nos estudos da linguagem para descrever padrões de organização dos enunciados. Ela é útil porque textos diferentes podem tratar do mesmo tema, mas organizar as informações com objetivos distintos: contar um acontecimento, caracterizar algo, explicar uma ideia ou convencer o leitor.",
      origin: "Não existe uma única pessoa que tenha criado as tipologias textuais. Elas resultam de estudos linguísticos, retóricos e discursivos sobre como as pessoas organizam a linguagem. A tradição retórica antiga já distinguia modos de discurso; a linguística moderna ampliou a análise para os textos e seus contextos de uso.",
      howItWorks: [
        ["Observe a ação dominante", "Pergunte o que o trecho faz principalmente: apresenta acontecimentos, caracteriza, explica, defende uma ideia ou orienta uma ação."],
        ["Procure marcas linguísticas", "Verbos de ação e sequência temporal favorecem a narração; adjetivos e estados favorecem a descrição; conectores causais e explicações favorecem a exposição; tese e justificativas indicam argumentação."],
        ["Não confunda tipologia com gênero", "Notícia, crônica, receita, artigo de opinião e reportagem são gêneros. Um gênero pode combinar narração, descrição, exposição e argumentação."],
        ["Considere o contexto", "A classificação depende do trecho e da finalidade comunicativa, não apenas de uma palavra isolada."]
      ],
      explanation: [
        ["Narração", "Apresenta acontecimentos em uma sequência temporal. Costuma envolver narrador, personagens, tempo, espaço e transformação de uma situação."],
        ["Descrição", "Destaca características, estados, aparência, ambiente ou impressões. Pode ser objetiva ou subjetiva."],
        ["Exposição", "Explica ou apresenta informações para tornar um assunto compreensível. Não precisa defender uma opinião."],
        ["Argumentação", "Defende uma tese por meio de razões, evidências, exemplos, comparações ou refutações."],
        ["Injunção", "Orienta, recomenda, instrui ou determina uma ação. Usa frequentemente verbos no imperativo ou construções de orientação."],
        ["Mistura de sequências", "Um artigo de opinião pode narrar um caso na introdução, expor dados e argumentar no desenvolvimento. Identifique a predominância do trecho solicitado."]
      ],
      examples: [
        ["Relato de acontecimento", "“Ao amanhecer, os moradores deixaram suas casas; horas depois, a água começou a baixar.”", "A sequência temporal e a mudança de situação indicam narração. O trecho relata o que aconteceu, em ordem."],
        ["Caracterização de ambiente", "“A sala era estreita, pouco iluminada e tinha paredes cobertas por cartazes antigos.”", "O foco está nas características da sala. Os adjetivos e a descrição espacial indicam descrição."],
        ["Explicação científica", "“A evaporação ocorre quando partículas de um líquido passam para o estado gasoso.”", "O trecho define um processo e explica um conceito. Sua finalidade é informar, portanto predomina a exposição."],
        ["Defesa de uma ideia", "“A ampliação de bibliotecas públicas deve ser prioridade, pois favorece o acesso democrático à leitura.”", "Há uma posição explícita e uma justificativa introduzida por “pois”. Isso caracteriza argumentação."],
        ["Instrução", "“Misture os ingredientes, aqueça a panela e aguarde até a massa engrossar.”", "Os verbos orientam ações em sequência. Predomina a injunção."],
        ["Gênero misto: notícia", "Uma notícia começa relatando um acidente e depois apresenta dados da Defesa Civil.", "A abertura pode ser narrativa; os dados têm função expositiva. O gênero notícia não corresponde a uma única tipologia fixa."],
        ["Gênero misto: crônica", "Uma crônica descreve uma praça, narra um encontro e termina com uma reflexão sobre a cidade.", "Há descrição, narração e argumentação/reflexão. A classificação depende do trecho analisado."],
        ["Argumento com exemplo", "“A coleta seletiva precisa avançar. Em bairros onde há pontos de entrega, o descarte irregular diminui.”", "A primeira frase apresenta tese; a segunda oferece um exemplo como apoio. Predomina a argumentação."],
        ["Exposição e opinião", "“A população urbana cresceu nas últimas décadas. Esse crescimento exige planejamento público responsável.”", "A primeira frase informa um dado; a segunda avalia e defende uma necessidade. O trecho combina exposição e argumentação."],
        ["Injunção indireta", "“Para evitar desperdício, é importante fechar a torneira enquanto se ensaboam as mãos.”", "Mesmo sem imperativo explícito, a frase orienta uma conduta. A finalidade injuntiva está presente."],
        ["Identificar a predominância", "“O personagem entrou, observou o corredor vazio e sentiu medo.”", "Há ações encadeadas e um personagem que vivencia os acontecimentos. O trecho é predominantemente narrativo, embora mencione um estado emocional."]
      ],
      mistakes: ["Classificar o gênero como se fosse a tipologia.", "Achar que todo texto tem apenas uma tipologia do início ao fim.", "Identificar argumentação apenas porque aparece uma opinião isolada.", "Confundir exposição, que explica, com argumentação, que defende uma tese."],
      summary: ["Tipologia descreve a organização predominante do trecho.", "Narração conta acontecimentos; descrição caracteriza; exposição explica; argumentação defende; injunção orienta.", "Gênero e tipologia são conceitos diferentes.", "Um texto real pode combinar sequências diferentes."],
      flashcards: [["Qual a diferença entre gênero e tipologia?", "Gênero é uma forma social de texto; tipologia é um modo de organizar o discurso."], ["Qual tipologia defende uma tese?", "A argumentação."], ["Qual tipologia orienta ações?", "A injunção."], ["Um gênero pode misturar tipologias?", "Sim. A classificação depende da sequência predominante no trecho."]],
      questions: [
        {q:"Em “A erosão é o desgaste do solo e das rochas provocado por agentes como água e vento”, predomina a tipologia:",options:["narrativa","descritiva","expositiva","injuntiva","argumentativa"],correct:2,why:"O trecho apresenta uma definição e explica um conceito, sem narrar ações ou defender uma tese.",whyOptions:["Não há sequência de acontecimentos.","Não predomina a caracterização sensorial.","Correta: a finalidade é explicar.","Não há instrução ao leitor.","Não há tese defendida com razões."]},
        {q:"Um artigo de opinião apresenta um caso, informa dados de pesquisa e defende uma política pública. Isso demonstra que:",options:["todo gênero possui uma única tipologia fixa","a presença de narração impede a argumentação","gêneros podem combinar sequências tipológicas, com uma predominante","exposição e argumentação são sinônimos","a tipologia depende apenas do tamanho do texto"],correct:2,why:"Gêneros reais articulam sequências diferentes conforme a finalidade de cada parte.",whyOptions:["Gênero não determina uma tipologia exclusiva.","Uma sequência narrativa pode introduzir o argumento.","Correta: a composição pode ser híbrida.","Expor informa; argumentar defende uma tese.","Extensão não define tipologia."]},
        {q:"A frase “Leia o aviso, preencha o formulário e entregue-o na secretaria” é predominantemente:",options:["descritiva","injuntiva","narrativa","expositiva","argumentativa"],correct:1,why:"Os verbos indicam procedimentos que o leitor deve executar.",whyOptions:["Não caracteriza objeto ou ambiente.","Correta: orienta ações.","Não relata acontecimentos passados.","Não explica um conceito.","Não apresenta tese e justificativas."]}
      ]
    }),

    "lit-colonial": chapter({
      title: "Literatura no Brasil Colonial: textos, contexto histórico e funções da escrita",
      intro: "A produção literária no período colonial precisa ser lida dentro das relações entre colonização, religião, poder, circulação de escritos e representação do território. O que hoje estudamos como literatura colonial reúne textos com funções distintas, nem todos escritos com a ideia moderna de literatura.",
      why: "Estudar esse período permite compreender como a escrita participou da construção de imagens sobre o Brasil, da catequese, da administração colonial e da formação de tradições culturais. Também permite perguntar quem escrevia, para quem, com quais interesses e quais vozes foram silenciadas.",
      origin: "A produção escrita começou a circular no contexto da expansão marítima portuguesa e da colonização iniciada no século XVI. Cartas, relatos de viagem, crônicas, textos religiosos e, posteriormente, manifestações barrocas surgiram em condições históricas diferentes. Por isso, não se deve tratar o período como um movimento estético homogêneo.",
      howItWorks: [
        ["Contextualize a autoria", "Identifique quem escreveu, sua posição social e a instituição ou grupo a que estava ligado."],
        ["Observe a finalidade", "O texto pode informar a Coroa, descrever território, converter populações, organizar a vida religiosa ou produzir efeito estético."],
        ["Analise a representação", "Pergunte como indígenas, africanos, colonizadores e a natureza aparecem no texto e de que ponto de vista são apresentados."],
        ["Relacione forma e época", "Recursos retóricos, religiosidade e conflitos políticos precisam ser interpretados dentro do contexto histórico."]
      ],
      explanation: [
        ["Literatura de informação", "Relatos e cartas descrevem território, recursos, povos e possibilidades econômicas para leitores europeus. São fontes históricas e construções de um olhar colonial."],
        ["Literatura jesuítica", "Textos, cartas, poemas e peças teatrais foram usados em ações missionárias e catequéticas. A linguagem estava vinculada ao projeto religioso."],
        ["Barroco", "Tendência marcada por contrastes, tensão entre matéria e espírito, recursos de linguagem, antíteses, paradoxos e elaboração formal."],
        ["Contexto colonial", "A sociedade era marcada por hierarquias, escravização, exploração econômica e domínio político português. A leitura deve reconhecer essas relações."],
        ["Ponto de vista", "Um relato não é uma janela neutra para a realidade: seleção de detalhes, adjetivos e comparações revelam interesses e valores."]
      ],
      examples: [
        ["Carta à autoridade", "Um escrivão descreve o litoral, a vegetação e as possibilidades de exploração econômica.", "O destinatário e a finalidade administrativa indicam literatura de informação. A descrição atende ao interesse de quem administra a colônia."],
        ["Descrição da paisagem", "Um relato chama a terra de fértil e destaca rios, árvores e abundância.", "Observe a seleção positiva de características: ela pode construir a imagem de território promissor para a colonização."],
        ["Olhar sobre povos indígenas", "Um texto descreve costumes indígenas como estranhos, usando os hábitos europeus como padrão.", "A descrição revela etnocentrismo: a cultura do autor é tomada como medida para julgar outra cultura."],
        ["Finalidade catequética", "Um poema religioso ensina princípios cristãos e organiza os versos para facilitar a memorização.", "A função didática e religiosa é central; a forma poética serve a um propósito de catequese."],
        ["Texto como fonte histórica", "Uma carta menciona a falta de alimentos em um assentamento colonial.", "A informação pode ajudar a estudar as condições materiais, mas precisa ser confrontada com outras fontes e com a posição do autor."],
        ["Antítese barroca", "Um poema contrapõe luz e sombra, pecado e perdão, corpo e espírito.", "A oposição de ideias é uma antítese. Ela expressa tensões religiosas e existenciais associadas à estética barroca."],
        ["Paradoxo", "Um eu lírico afirma que “o silêncio grita” para expressar sofrimento.", "A combinação aparentemente contraditória produz sentido figurado. O paradoxo intensifica a tensão emocional."],
        ["Hipérbole", "Um sermão afirma que a injustiça pesa mais que montanhas.", "O exagero enfatiza a gravidade moral do problema. É um recurso retórico, não uma afirmação literal."],
        ["Comparação de textos", "Uma carta descreve a terra para a Coroa; um poema religioso convoca o leitor à reflexão espiritual.", "Os temas podem ser coloniais, mas as funções são diferentes: informar e persuadir/ensinar religiosamente."],
        ["Crítica de fonte", "Um relato chama a ocupação de “descobrimento” e não menciona a presença indígena anterior.", "A ausência é significativa: a linguagem pode naturalizar a perspectiva europeia e invisibilizar populações que já habitavam o território."],
        ["Leitura de contexto", "Um texto apresenta a riqueza colonial como resultado apenas do trabalho dos colonizadores.", "A interpretação deve questionar o apagamento do trabalho compulsório e da escravização, relacionando discurso e estrutura social."]
      ],
      mistakes: ["Chamar todos os textos coloniais de literatura barroca.", "Ler relatos de viagem como descrições neutras e completas.", "Ignorar autoria, destinatário e finalidade.", "Confundir a data do texto com o contexto de publicação ou circulação."],
      summary: ["A escrita colonial tinha funções informativas, religiosas, administrativas e estéticas.", "Literatura de informação e produção jesuítica não são a mesma coisa.", "O Barroco trabalha tensões, contrastes e elaboração retórica.", "A leitura crítica investiga ponto de vista, contexto e silêncios."],
      flashcards: [["Qual a função frequente da literatura de informação?", "Descrever território, recursos e povos para leitores e autoridades europeias."], ["O que caracteriza a literatura jesuítica?", "Vínculo com a missão religiosa e a catequese."], ["O que é antítese?", "Oposição de ideias ou imagens."], ["Por que a fonte colonial não é neutra?", "Porque tem autoria, finalidade, seleção de informações e ponto de vista."]],
      questions: [
        {q:"Ao analisar um relato colonial que descreve a terra como abundante e promissora, a leitura mais adequada é:",options:["aceitar a descrição como retrato neutro","investigar o destinatário e os interesses que orientam a descrição","desconsiderar a época em que foi escrito","classificá-lo automaticamente como poema barroco","supor que não havia povos no território"],correct:1,why:"A contextualização permite entender a função do relato e a perspectiva do autor.",whyOptions:["A fonte é situada e seletiva.","Correta: autoria, público e finalidade orientam a análise.","O contexto é indispensável.","O gênero e a função não autorizam essa classificação automática.","A afirmação apaga a presença indígena."]},
        {q:"O uso recorrente de contrastes entre corpo e espírito em textos barrocos expressa:",options:["ausência de conflito religioso","tensões e dualidades características de uma visão de mundo marcada por contrastes","linguagem exclusivamente científica","rejeição de recursos retóricos","falta de intenção estética"],correct:1,why:"O Barroco frequentemente dramatiza conflitos entre dimensões materiais e espirituais.",whyOptions:["A tensão é justamente um traço importante.","Correta: reconhece o contraste e seu contexto.","Não é uma linguagem científica.","O Barroco utiliza recursos retóricos elaborados.","Há forte elaboração formal."]},
        {q:"Um texto missionário que emprega versos para ensinar doutrina religiosa revela principalmente:",options:["função catequética","função cartográfica","neutralidade documental","intenção de abolir a colonização","caráter exclusivamente científico"],correct:0,why:"O conteúdo e o uso didático da forma poética indicam propósito catequético.",whyOptions:["Correta: ensinar doutrina religiosa.","Não representa mapas ou localização.","A autoria e a finalidade precisam ser consideradas.","Essa conclusão não decorre do enunciado.","O objetivo é religioso, não científico."]}
      ]
    }),

    "red-leitura-tema": chapter({
      title: "Redação: leitura da proposta, recorte temático e planejamento",
      intro: "Antes de escrever, é preciso descobrir exatamente o que a proposta solicita. Um texto pode ser bem escrito e ainda perder qualidade se fugir do tema, discutir apenas uma palavra do comando ou não apresentar um ponto de vista claro.",
      why: "O planejamento reduz a chance de fuga ao tema, repetição de ideias e argumentos desconectados. É uma etapa de leitura e raciocínio: transforma uma proposta ampla em um problema específico que pode ser discutido dentro do espaço disponível.",
      origin: "Planejar textos é uma prática antiga da retórica e da produção escrita. Na escola e nos exames, a leitura da proposta funciona como uma etapa de interpretação: o candidato precisa identificar assunto, delimitação, comando, gênero e situação comunicativa antes de escolher os argumentos.",
      howItWorks: [
        ["Separe tema e comando", "O tema indica o assunto; o comando diz o que fazer com ele, como discutir causas, consequências, desafios ou caminhos."],
        ["Marque os termos centrais", "Identifique palavras que limitam o assunto por tempo, lugar, grupo social ou dimensão do problema."],
        ["Formule uma pergunta", "Transforme a proposta em uma pergunta objetiva. Ela ajuda a construir uma resposta que será a tese."],
        ["Defina um recorte viável", "Escolha um aspecto que permita argumentar com profundidade, sem tentar falar de tudo."],
        ["Confira o gênero e as regras", "Siga o texto solicitado, o número de linhas e os critérios do edital da edição."]
      ],
      explanation: [
        ["Tema", "É o campo geral de discussão apresentado pela proposta."],
        ["Delimitação", "É a restrição do tema: por exemplo, em vez de falar de tecnologia em geral, discutir seus efeitos na aprendizagem escolar."],
        ["Tese", "É a resposta central que o texto defenderá. Precisa ser discutível, clara e relacionada ao comando."],
        ["Repertório", "É uma referência pertinente — histórica, cultural, científica ou social — usada para esclarecer ou sustentar um argumento."],
        ["Projeto de texto", "É a organização prévia da tese e dos argumentos, definindo o papel de cada parágrafo."]
      ],
      examples: [
        ["Tema amplo", "Proposta: “Os desafios da mobilidade urbana nas cidades brasileiras”.", "Assunto: mobilidade urbana. Delimitação possível: transporte público insuficiente e desigualdade no acesso. Evite tentar discutir todas as questões urbanas de uma vez."],
        ["Transformar em pergunta", "Tema: “Desinformação e saúde pública”.", "Pergunte: como a circulação de informações falsas prejudica decisões de saúde? A pergunta orienta a tese e evita um texto genérico sobre internet."],
        ["Identificar o comando", "Comando: “Discuta os fatores que dificultam o acesso à leitura”.", "O verbo “discuta” exige análise; “fatores” pede causas ou obstáculos. Um texto que apenas elogia a leitura não cumpre a tarefa."],
        ["Construir um recorte", "Tema: “Preservação ambiental”.", "Recorte: descarte inadequado de resíduos em áreas urbanas. É específico o bastante para desenvolver causas, consequências e medidas."],
        ["Tese causal", "Tema: evasão escolar no ensino médio.", "Tese possível: a evasão é agravada pela necessidade de trabalho precoce e pela falta de apoio pedagógico. A tese anuncia dois eixos que podem virar parágrafos."],
        ["Tese de contraste", "Tema: uso de tecnologia na educação.", "Tese possível: recursos digitais ampliam o acesso a conteúdos, mas seus benefícios dependem de infraestrutura e orientação docente. A tese evita uma posição simplista."],
        ["Evitar fuga parcial", "Tema: violência contra a mulher no ambiente digital.", "Falar apenas de violência urbana em geral é insuficiente. É necessário manter o foco nas manifestações digitais, nos impactos e nos mecanismos de proteção."],
        ["Escolher repertório", "Tema: insegurança alimentar.", "Uma referência a políticas de segurança alimentar pode ser útil se explicar o problema. Citar um dado ou lei sem relacioná-lo à tese vira enfeite."],
        ["Planejar dois argumentos", "Tese: desinformação prejudica a saúde coletiva por gerar decisões individuais arriscadas e sobrecarregar serviços públicos.", "Parágrafo 1 desenvolve o risco individual; parágrafo 2 explica efeitos coletivos. Cada parágrafo cumpre uma função diferente."],
        ["Testar a tese", "Tese: “A educação é muito importante e deve melhorar”.", "A frase é vaga. Reescreva: “A desigualdade de infraestrutura entre escolas amplia diferenças de aprendizagem e exige investimento com critérios públicos transparentes”. Agora há problema e posição."],
        ["Verificar aderência", "Tema: impactos das mudanças climáticas sobre populações costeiras.", "Pergunte a cada parágrafo: ele trata de mudanças climáticas, de populações costeiras e de impactos? Se responder apenas a um dos três, ajuste o recorte."]
      ],
      mistakes: ["Começar a escrever sem identificar o comando.", "Falar do tema de forma ampla e superficial.", "Apresentar uma frase de senso comum como tese.", "Usar repertório famoso sem explicar a relação com o argumento.", "Ignorar o gênero e as regras específicas do edital."],
      summary: ["Leia o tema e o comando separadamente.", "Delimite o assunto e transforme-o em pergunta.", "Responda à pergunta com uma tese discutível.", "Planeje argumentos diferentes e pertinentes.", "Confira as instruções oficiais da edição."],
      flashcards: [["O que é recorte temático?", "É a delimitação do assunto para torná-lo possível de discutir com profundidade."], ["O que a tese faz?", "Apresenta a posição central que o texto defenderá."], ["Por que identificar o comando?", "Porque ele define a tarefa solicitada pela proposta."], ["O que é repertório produtivo?", "Referência pertinente explicada e conectada ao argumento."]],
      questions: [
        {q:"Uma proposta solicita discutir os obstáculos à inclusão digital de estudantes da rede pública. Qual tese atende melhor ao recorte?",options:["A tecnologia mudou o mundo em muitos aspectos.","A inclusão digital é importante para a sociedade.","A falta de conexão estável e de equipamentos adequados limita a participação escolar e aprofunda desigualdades educacionais.","Os celulares são usados por milhões de pessoas.","A internet surgiu no século XX."],correct:2,why:"A tese trata especificamente dos obstáculos e apresenta duas causas relacionadas à inclusão digital escolar.",whyOptions:["É ampla e não responde ao recorte.","É uma afirmação genérica, sem explicação.","Correta: delimita o problema e apresenta uma posição.","É informação isolada e não discute obstáculos.","É um dado histórico sem relação argumentativa direta."]},
        {q:"Ao planejar uma redação, o repertório sociocultural deve:",options:["substituir a tese","ser citado mesmo sem relação com o tema","ser pertinente e explicado em conexão com o argumento","ocupar necessariamente a primeira frase","ser formado apenas por citações famosas"],correct:2,why:"A referência precisa cumprir uma função no raciocínio, não apenas aparecer no texto.",whyOptions:["A tese continua necessária.","Uma citação solta não fortalece o argumento.","Correta: relação e explicação dão produtividade ao repertório.","Não existe posição obrigatória para toda referência.","Conhecimentos históricos, dados e exemplos também podem ser repertório."]},
        {q:"Uma forma eficiente de verificar se o texto mantém o tema é:",options:["contar quantas vezes o título aparece","conferir se cada parágrafo responde ao recorte e ao comando da proposta","usar palavras difíceis em todos os períodos","evitar exemplos","repetir a tese sem desenvolver"],correct:1,why:"A aderência temática precisa ser verificada ao longo de todo o texto.",whyOptions:["A repetição do título não garante pertinência.","Correta: verifica a função de cada parte do texto.","Vocabulário rebuscado não resolve fuga ao tema.","Exemplos pertinentes podem fortalecer o argumento.","Repetição sem desenvolvimento gera redundância."]}
      ]
    }),

    "eng-textos-verbais": chapter({
      title: "Inglês: interpretação de textos verbais e estratégias de leitura",
      intro: "No vestibular, ler em inglês não significa traduzir palavra por palavra. O objetivo é construir o sentido global, localizar informações específicas, reconhecer relações entre ideias e perceber a intenção do texto. Título, imagens, cognatos, conectores e contexto ajudam a compreender vocábulos desconhecidos.",
      why: "A leitura estratégica foi desenvolvida para que o leitor compreenda textos reais sem depender de tradução integral. Em uma prova, o tempo é limitado e o texto pode conter palavras desconhecidas; por isso, é importante usar pistas linguísticas e contextuais.",
      origin: "As estratégias de leitura são estudadas na linguística aplicada e no ensino de línguas. Elas articulam conhecimentos de vocabulário, gramática, gênero textual e inferência. Não são uma fórmula para adivinhar: são procedimentos para justificar interpretações com evidências do próprio texto.",
      howItWorks: [
        ["Skimming", "Leia título, subtítulos, início e conclusão para captar o assunto geral."],
        ["Scanning", "Procure informação específica, como nome, data, local ou número."],
        ["Cognatos e falsos cognatos", "Palavras parecidas com o português podem ajudar, mas algumas enganam e precisam de contexto."],
        ["Conectores", "But, however, because, therefore e although sinalizam oposição, causa, consequência ou concessão."],
        ["Referência pronominal", "Identifique a que substantivo se referem it, they, this, that e outros pronomes."]
      ],
      explanation: [
        ["Ideia principal", "É a mensagem central do texto, não um detalhe isolado."],
        ["Detalhe explícito", "É uma informação apresentada diretamente e que pode ser localizada por scanning."],
        ["Inferência", "É uma conclusão sustentada por pistas, ainda que não esteja escrita literalmente."],
        ["Tom e finalidade", "O texto pode informar, persuadir, alertar, instruir, criticar ou entreter."],
        ["Vocabulário em contexto", "O sentido de uma palavra deve ser escolhido de acordo com a frase e o assunto, não apenas por semelhança gráfica."]
      ],
      examples: [
        ["Título e assunto", "Título: “Cities under pressure: the future of public transport”.", "As palavras cities e public transport indicam que o texto discute transporte público urbano. Não é necessário traduzir cada palavra para prever o tema."],
        ["Cognato", "“Technology can improve communication.”", "Technology, improve e communication são cognatos transparentes. A frase afirma que a tecnologia pode melhorar a comunicação."],
        ["Falso cognato", "“The actual problem is the lack of clean water.”", "Actual significa “real/verdadeiro”, não “atual” nesse contexto. A frase fala do problema real: a falta de água limpa."],
        ["Conector de oposição", "“The app is useful; however, it requires internet access.”", "However significa “entretanto”. A segunda parte limita a avaliação positiva da primeira."],
        ["Causa", "“Many students study online because schools are closed.”", "Because introduz a causa: as escolas estão fechadas. O estudo on-line é a consequência/contexto apresentado."],
        ["Referência pronominal", "“Maria bought a book. She reads it every night.”", "She retoma Maria; it retoma a book. A referência evita repetição e ajuda a acompanhar o sentido."],
        ["Inferência", "“Tom put on a coat, took an umbrella and looked at the dark sky.”", "O texto não diz diretamente que vai chover, mas as pistas permitem inferir que o tempo está ruim ou pode chover."],
        ["Finalidade", "“Wash your hands for at least 20 seconds.”", "O imperativo e a orientação de procedimento indicam finalidade instrucional."],
        ["Scanning", "“The conference will take place on 18 May in London.”", "Se a pergunta pede data e local, procure os marcadores numéricos e o nome próprio; não é preciso traduzir o texto inteiro."],
        ["Ideia principal", "Um texto repete que o desperdício de alimentos aumenta custos e pressiona recursos naturais.", "A ideia central provavelmente relaciona desperdício de alimentos a impactos econômicos e ambientais, não apenas a um exemplo citado."],
        ["Concessão", "“Although the service is expensive, many families use it.”", "Although apresenta concessão: apesar do preço elevado, muitas famílias utilizam o serviço."]
      ],
      mistakes: ["Traduzir palavra por palavra e perder a ideia global.", "Escolher o significado de um falso cognato pela semelhança com o português.", "Ignorar conectores que mudam a relação entre frases.", "Confundir inferência fundamentada com opinião pessoal."],
      summary: ["Comece pelo título e pela ideia geral.", "Use scanning para buscar detalhes.", "Observe cognatos, conectores e pronomes.", "Infira somente o que as pistas permitem.", "Comprove a alternativa no texto."],
      flashcards: [["O que é skimming?", "Leitura rápida para captar o sentido geral."], ["O que é scanning?", "Busca de informação específica no texto."], ["O que significa however?", "Entretanto; indica oposição ou contraste."], ["Actual significa atual?", "Em geral, actual significa real ou verdadeiro; atual costuma ser current." ]],
      questions: [
        {q:"Na frase “The plan is expensive; however, it may reduce pollution”, however indica:",options:["causa","adição","oposição ou contraste","tempo futuro","condição"],correct:2,why:"O conector apresenta uma ressalva ou contraste entre o custo e o possível benefício do plano.",whyOptions:["Não explica a causa.","Não apenas adiciona informação.","Correta: indica contraste.","Não é marcador de futuro.","Não introduz condição."]},
        {q:"Em “The children were tired, so they went home”, so expressa:",options:["consequência","oposição","concessão","comparação","finalidade"],correct:0,why:"So liga o cansaço à consequência de irem para casa.",whyOptions:["Correta: consequência.","Não há contraste.","Não há concessão.","Não há comparação.","Não expressa objetivo."]},
        {q:"A estratégia mais adequada para localizar apenas o horário de um evento em um texto longo é:",options:["traduzir cada parágrafo","scanning","ignorar os números","ler somente a conclusão","procurar sinônimos sem observar o contexto"],correct:1,why:"Scanning permite localizar rapidamente uma informação específica como horário ou data.",whyOptions:["É desnecessariamente lento.","Correta: busca pontual.","Os números podem ser justamente a informação desejada.","A informação pode estar em outra parte.","A tarefa pede dado pontual."]}
      ]
    }),

    "esp-textos-verbais": chapter({
      title: "Espanhol: compreensão de textos e leitura por contexto",
      intro: "A proximidade entre português e espanhol facilita o reconhecimento de muitas palavras, mas também cria armadilhas. A interpretação exige atenção ao contexto, aos conectores, aos pronomes, aos tempos verbais e aos falsos cognatos.",
      why: "O estudo de leitura em espanhol busca desenvolver autonomia para compreender textos de diferentes países e variedades linguísticas. A semelhança entre as línguas ajuda, mas não elimina diferenças de sentido, uso e estrutura.",
      origin: "As estratégias de compreensão textual são ferramentas de leitura aplicadas ao espanhol como língua estrangeira. Elas combinam vocabulário, gramática, contexto cultural e inferência; não dependem de traduzir o texto inteiro.",
      howItWorks: [
        ["Reconheça o gênero e o assunto", "Observe título, fonte, público e organização do texto."],
        ["Use cognatos com cautela", "A proximidade lexical facilita a leitura, mas confirme o sentido pela frase."],
        ["Leia conectores", "Pero, aunque, porque, por eso e sin embargo organizam as relações entre ideias."],
        ["Observe marcas gramaticais", "Tempos verbais, artigos e pronomes ajudam a identificar quem faz o quê e quando."],
        ["Considere variedades", "O espanhol apresenta diferenças regionais de vocabulário e pronúncia; o contexto ajuda a interpretar."]
      ],
      explanation: [
        ["Cognatos", "Palavras semelhantes em português e espanhol com significado próximo, como importante e importante."],
        ["Falsos cognatos", "Palavras parecidas na forma, mas com sentidos diferentes, como embarazada (grávida) e oficina (escritório/consultório, conforme o contexto)."],
        ["Conectores", "Palavras que indicam oposição, causa, consequência, condição e adição."],
        ["Inferência", "Conclusão construída a partir de pistas textuais e conhecimento de mundo."],
        ["Intenção comunicativa", "O autor pode informar, relatar, aconselhar, divulgar ou defender uma posição."]
      ],
      examples: [
        ["Cognato transparente", "“La educación es importante para el desarrollo social.”", "Educación, importante e social são facilmente reconhecidas. O enunciado relaciona educação e desenvolvimento social."],
        ["Falso cognato: embarazada", "“Mi hermana está embarazada.”", "Embarazada significa grávida. Não significa embaraçada ou envergonhada."],
        ["Falso cognato: oficina", "“Trabajo en una oficina del centro.”", "Nesse contexto, oficina é escritório. Em português, oficina costuma lembrar local de reparo, mas esse sentido não se aplica aqui."],
        ["Conector de oposição", "“Quería viajar, pero no tenía dinero.”", "Pero significa mas. A falta de dinheiro contrasta com o desejo de viajar."],
        ["Conector de causa", "“No salió porque estaba lloviendo.”", "Porque apresenta a razão de não ter saído: estava chovendo."],
        ["Conector de consequência", "“Estudó mucho; por eso aprobó.”", "Por eso significa por isso/por essa razão. A aprovação é apresentada como consequência do estudo."],
        ["Identificar tempo", "“Ayer visitamos el museo.”", "Ayer significa ontem e visitamos está no pretérito. O acontecimento ocorreu no passado."],
        ["Pronome", "“Ana compró las entradas y las guardó.”", "Las retoma las entradas. A referência evita repetir o substantivo e mantém a coesão."],
        ["Finalidade do anúncio", "“Oferta válida hasta el viernes. ¡Aprovecha!”", "A expressão de validade e o imperativo indicam anúncio com intenção de estimular uma compra ou ação."],
        ["Inferência", "“El suelo estaba mojado y todos llevaban paraguas.”", "As pistas sugerem chuva recente ou em andamento, ainda que a palavra lluvia não apareça."],
        ["Ideia central", "Um artigo apresenta dados sobre consumo de água e recomenda reduzir desperdícios.", "A ideia central é a necessidade de uso responsável da água, sustentada por dados e recomendações."]
      ],
      mistakes: ["Confiar em toda palavra parecida com o português.", "Ignorar o conector e inverter a relação lógica.", "Confundir o tempo do verbo com o tempo do texto sem observar marcadores.", "Usar uma variedade regional como se fosse a única forma correta."],
      summary: ["A semelhança entre as línguas ajuda, mas não garante o significado.", "Falsos cognatos precisam ser reconhecidos pelo contexto.", "Conectores mostram a relação entre ideias.", "Pronomes e tempos verbais ajudam a reconstruir o sentido."],
      flashcards: [["O que significa embarazada?", "Grávida."], ["O que pode significar oficina em espanhol?", "Escritório ou local de trabalho, dependendo do contexto."], ["O que significa pero?", "Mas; indica oposição."], ["O que significa por eso?", "Por isso; indica consequência."]],
      questions: [
        {q:"Na frase “Aunque estaba cansado, siguió trabajando”, aunque expressa:",options:["causa","concessão","consequência","finalidade","adição"],correct:1,why:"Aunque significa embora e introduz uma circunstância que não impede a ação principal.",whyOptions:["Não apresenta causa.","Correta: concessão.","Não significa por isso.","Não indica objetivo.","Não apenas soma informações."]},
        {q:"Em “La mujer está embarazada”, a palavra embarazada significa:",options:["envergonhada","confusa","grávida","atrasada","preocupada"],correct:2,why:"Embarazada é um falso cognato em relação ao português e significa grávida.",whyOptions:["Não é o sentido usual.","Não é o sentido da palavra.","Correta: grávida.","Não significa atrasada.","Não significa preocupada."]},
        {q:"A expressão “por lo tanto” introduz uma relação de:",options:["consequência","oposição","tempo","dúvida","comparação"],correct:0,why:"Por lo tanto equivale a portanto e apresenta uma conclusão ou consequência.",whyOptions:["Correta: consequência/conclusão.","Não expressa oposição.","Não localiza tempo.","Não apresenta dúvida.","Não compara elementos."]}
      ]
    }),

    "fra-textos-verbais": chapter({
      title: "Francês: compreensão de textos, pistas linguísticas e contexto",
      intro: "A leitura em francês exige observar o assunto, os conectores, os pronomes, os tempos verbais e o contexto. Mesmo quando o vocabulário é limitado, o leitor pode compreender a organização global e localizar informações apoiado em pistas.",
      why: "A interpretação estratégica permite compreender textos autênticos sem depender de tradução palavra por palavra. Em exames, essa competência é importante porque a questão costuma avaliar o sentido, a intenção e a relação entre ideias.",
      origin: "As estratégias usadas no ensino de leitura em língua estrangeira vêm de estudos de compreensão textual e linguística aplicada. Elas ensinam o leitor a combinar conhecimento linguístico, contexto, gênero e inferência.",
      howItWorks: [
        ["Antecipe o assunto", "Leia o título, observe a fonte e reconheça palavras transparentes."],
        ["Localize informação", "Procure nomes, datas, números e palavras repetidas quando a pergunta solicitar um detalhe."],
        ["Observe conectores", "Mais, mais aussi, parce que, donc e pourtant modificam a relação entre frases."],
        ["Reconheça negação", "Ne…pas, ne…jamais e outras construções podem inverter o sentido esperado."],
        ["Use o contexto", "O sentido de uma palavra desconhecida pode ser inferido pela frase e pelo tema."]
      ],
      explanation: [
        ["Cognatos", "Palavras como important, nation e information se parecem com palavras do português e facilitam a leitura."],
        ["Conectores", "Mais indica oposição; parce que apresenta causa; donc indica consequência; pourtant expressa contraste."],
        ["Negação", "A estrutura ne…pas geralmente marca negação, embora em registros informais o ne possa desaparecer na fala."],
        ["Tempo verbal", "O presente, o passé composé e o imparfait ajudam a localizar ações e estados no tempo."],
        ["Intenção", "Textos podem informar, anunciar, orientar, narrar ou defender uma ideia."]
      ],
      examples: [
        ["Reconhecer cognatos", "“L’éducation est importante pour la société.”", "Éducation, importante e société permitem reconhecer que a frase afirma a importância da educação para a sociedade."],
        ["Oposição", "“Le transport est rapide, mais il est cher.”", "Mais significa mas. O segundo trecho contrasta rapidez com custo elevado."],
        ["Causa", "“Elle reste à la maison parce qu’elle est malade.”", "Parce que introduz a causa: ela está doente."],
        ["Consequência", "“Il a beaucoup étudié, donc il a réussi.”", "Donc equivale a portanto. A aprovação é apresentada como consequência do estudo."],
        ["Negação", "“Je ne comprends pas la question.”", "Ne…pas forma a negação. O sentido é “não compreendo a pergunta”."],
        ["Informação específica", "“La réunion commence à 14 h 30.”", "Se a pergunta solicita o horário, procure o padrão numérico. A reunião começa às 14h30."],
        ["Intenção de anúncio", "“Soldes d’été: jusqu’à moins 50 %.”", "O vocabulário de promoção e o percentual indicam anúncio comercial de descontos de verão."],
        ["Inferência", "“Il neige; les rues sont blanches.”", "A neve explica a aparência branca das ruas. A relação pode ser inferida pelo conhecimento de mundo."],
        ["Passado", "“Hier, nous avons visité le musée.”", "Hier significa ontem; avons visité está no passé composé, indicando uma ação concluída no passado."],
        ["Contraste", "“Pourtant, elle a continué.”", "Pourtant significa contudo/no entanto e mostra que a ação ocorreu apesar de uma expectativa contrária."],
        ["Ideia central", "Um texto apresenta dificuldades de acesso a bibliotecas e propõe ampliar horários e acervos.", "A ideia global é melhorar o acesso à leitura por meio de serviços bibliotecários mais disponíveis."]
      ],
      mistakes: ["Ignorar negação e interpretar o contrário.", "Confundir mais francês com mais português: em francês mais significa mas.", "Traduzir cada palavra sem observar a estrutura.", "Não reconhecer o papel dos conectores."],
      summary: ["Use título, fonte e cognatos para antecipar o tema.", "Observe conectores, negação e tempos verbais.", "Use pistas para inferir o sentido de vocábulos.", "Localize detalhes diretamente quando a questão pedir uma informação específica."],
      flashcards: [["O que significa mais em francês?", "Mas."], ["O que significa parce que?", "Porque; introduz causa."], ["O que significa donc?", "Portanto; introduz consequência."], ["Como se forma a negação básica?", "Com ne…pas em torno do verbo, no padrão escrito formal."]],
      questions: [
        {q:"Na frase “Il voulait sortir, mais il pleuvait”, mais indica:",options:["causa","oposição","consequência","finalidade","tempo"],correct:1,why:"Mais significa mas e introduz contraste entre o desejo de sair e a chuva.",whyOptions:["A causa é indicada por parce que.","Correta: oposição.","Não é portanto.","Não expressa objetivo.","Não localiza tempo."]},
        {q:"Em “Je ne parle pas espagnol”, a estrutura ne…pas indica:",options:["dúvida","negação","passado","condição","comparação"],correct:1,why:"Ne…pas é a estrutura básica de negação no francês escrito.",whyOptions:["Não há dúvida.","Correta: negação.","O tempo é presente.","Não há condição.","Não há comparação."]},
        {q:"A palavra donc, em um texto argumentativo, costuma introduzir:",options:["uma consequência ou conclusão","uma oposição","uma enumeração de nomes","uma pergunta direta","uma descrição física"],correct:0,why:"Donc equivale a portanto e apresenta consequência ou conclusão.",whyOptions:["Correta: conclusão/consequência.","Mais ou pourtant podem marcar contraste.","Não é função de donc.","Não é marcador interrogativo.","Não caracteriza aparência."]}
      ]
    }),

    "hist-antiguidade": chapter({
      title: "Antiguidade Oriental e Ocidental: sociedade, poder e economia",
      intro: "As sociedades antigas não formavam um bloco único. Egípcios, mesopotâmicos, hebreus, fenícios, gregos e romanos possuíam instituições, economias, crenças e formas de poder diferentes. A comparação histórica exige identificar semelhanças sem apagar diferenças.",
      why: "Estudar a Antiguidade ajuda a compreender a formação de cidades, Estados, leis, sistemas de escrita, religiões, comércio, cidadania e formas de trabalho. Muitas instituições atuais foram transformadas ao longo do tempo a partir de experiências históricas muito distintas.",
      origin: "A Antiguidade é uma periodização historiográfica usada para organizar processos históricos de sociedades antigas. Não foi uma época vivida por todas as regiões ao mesmo tempo da mesma maneira. A divisão entre Antiguidade Oriental e Ocidental é uma ferramenta didática, não uma fronteira natural e absoluta.",
      howItWorks: [
        ["Localize tempo e espaço", "Identifique a região, o período e o ambiente em que a sociedade se desenvolveu."],
        ["Observe a base econômica", "Agricultura, comércio, tributação, escravidão e controle de recursos ajudam a explicar o poder."],
        ["Investigue instituições", "Reis, sacerdotes, assembleias, leis e exércitos organizavam relações políticas e sociais."],
        ["Leia as fontes criticamente", "Leis, inscrições e narrativas foram produzidas por grupos específicos e não representam igualmente toda a população."],
        ["Compare sem generalizar", "Duas sociedades podem usar agricultura irrigada, mas ter estruturas políticas e relações sociais diferentes."]
      ],
      explanation: [
        ["Mesopotâmia", "Região entre os rios Tigre e Eufrates, marcada por cidades e diferentes formações políticas, como cidades-Estado e impérios."],
        ["Egito", "A organização política e econômica relacionava-se ao Nilo, à agricultura, à tributação e ao poder do faraó."],
        ["Hebreus", "Sua história inclui tradições religiosas e políticas próprias, com impacto importante na história das religiões monoteístas."],
        ["Fenícios", "Cidades comerciais marítimas conectaram diferentes regiões do Mediterrâneo e contribuíram para a difusão de práticas de escrita alfabética."],
        ["Grécia", "O mundo grego era formado por pólis diversas. Atenas e Esparta tinham modelos políticos e sociais diferentes."],
        ["Roma", "Passou por Monarquia, República e Império; sua expansão alterou instituições, cidadania, economia e relações de trabalho."]
      ],
      examples: [
        ["Agricultura e rios", "Uma comunidade constrói canais para controlar a água de um rio.", "O controle da água favorece a agricultura e exige coordenação de trabalho. Porém, não significa que todas as sociedades hidráulicas tenham o mesmo tipo de governo."],
        ["Cidade-Estado", "Uma cidade controla seu território e possui instituições próprias.", "É uma forma política comum em partes da Mesopotâmia e no mundo grego, mas as instituições e os contextos não são idênticos."],
        ["Poder faraônico", "Uma inscrição associa o faraó à ordem divina e à prosperidade do Egito.", "A fonte ajuda a compreender a legitimação religiosa do poder, mas não prova que todos os habitantes pensassem da mesma maneira."],
        ["Comércio fenício", "Objetos encontrados em portos distantes indicam circulação de mercadorias.", "A circulação material sugere redes comerciais e contatos entre comunidades do Mediterrâneo."],
        ["Democracia ateniense", "Uma assembleia reúne cidadãos homens livres para deliberar.", "É uma experiência de participação política, mas restrita: mulheres, escravizados e estrangeiros não tinham a mesma cidadania."],
        ["Esparta", "A educação e a organização social espartanas enfatizam disciplina militar.", "O exemplo ajuda a contrastar modelos de pólis, mas não deve reduzir toda a sociedade espartana a um único aspecto."],
        ["República romana", "Magistraturas, Senado e assembleias participam das instituições políticas.", "A República tinha mecanismos de participação e disputa, mas o poder era profundamente desigual e marcado por conflitos sociais."],
        ["Expansão romana", "A conquista de territórios amplia tributos, escravizados e circulação de mercadorias.", "A expansão fortaleceu a economia e o poder de Roma, ao mesmo tempo em que aprofundou tensões sociais e políticas."],
        ["Lei escrita", "Um código registra penas e obrigações.", "A lei escrita pode tornar regras públicas, mas é necessário investigar para quem valiam e quais grupos tinham acesso à justiça."],
        ["Fonte histórica", "Uma inscrição celebra uma vitória militar do rei.", "A inscrição é evidência da propaganda do poder. O historiador compara-a com outras fontes para reconstruir o acontecimento."],
        ["Comparação", "Duas sociedades antigas dependem da agricultura, mas uma é organizada por cidades-Estado e outra por um reino centralizado.", "A semelhança econômica não elimina a diferença política. A comparação histórica deve considerar várias dimensões."]
      ],
      mistakes: ["Tratar toda Antiguidade como uma única civilização.", "Supor que democracia ateniense incluía todos os habitantes.", "Confundir escravidão antiga com todas as formas históricas de escravidão como se fossem idênticas.", "Ler inscrições oficiais como relatos neutros."],
      summary: ["A Antiguidade reúne sociedades diversas.", "Ambiente, economia e instituições se relacionam.", "Cidadania e direitos eram restritos e variavam entre sociedades.", "Fontes precisam ser contextualizadas e comparadas."],
      flashcards: [["O que era uma pólis?", "Uma comunidade política organizada como cidade-Estado no mundo grego."], ["Quem era excluído da cidadania ateniense?", "Entre outros grupos, mulheres, escravizados e estrangeiros."], ["Qual a importância dos rios no Egito?", "A agricultura e a organização econômica estavam fortemente ligadas ao Nilo."], ["Por que uma inscrição real exige leitura crítica?", "Porque pode celebrar o governante e funcionar como propaganda política."]],
      questions: [
        {q:"A experiência democrática ateniense deve ser compreendida como:",options:["um sistema de participação universal","uma forma de participação política restrita aos cidadãos reconhecidos pela pólis","um governo sem desigualdades sociais","uma instituição idêntica à democracia contemporânea","um regime que incluía todos os escravizados"],correct:1,why:"A cidadania ateniense era restrita e excluía diversos grupos da participação política.",whyOptions:["Não era universal.","Correta: reconhece os limites da cidadania.","A sociedade mantinha desigualdades.","Não se deve projetar instituições atuais sem contextualizar.","Escravizados eram excluídos."]},
        {q:"Uma inscrição que celebra as conquistas de um faraó deve ser analisada como:",options:["documento neutro e completo","fonte produzida em contexto de poder, que pode legitimar o governante","prova de que não havia conflitos","relato escrito por todos os habitantes","texto sem valor histórico"],correct:1,why:"A fonte é útil, mas sua autoria e função política precisam ser consideradas.",whyOptions:["Nenhuma fonte é automaticamente neutra.","Correta: considera contexto e finalidade.","A celebração não elimina conflitos.","A autoria não representa toda a população.","Fontes oficiais podem ser valiosas quando criticadas."]},
        {q:"A comparação entre sociedades antigas exige:",options:["apenas comparar datas","considerar economia, instituições, relações sociais e contexto","supor que o mesmo ambiente gera o mesmo governo","ignorar fontes materiais","usar categorias atuais sem adaptação"],correct:1,why:"A comparação contextual evita generalizações e anacronismos.",whyOptions:["Datas sozinhas não explicam processos.","Correta: reúne dimensões históricas essenciais.","Condições parecidas não determinam instituições idênticas.","Fontes materiais são importantes.","Categorias precisam ser contextualizadas."]}
      ]
    }),

    "geo-cartografia": chapter({
      title: "Cartografia: escala, orientação, coordenadas e leitura de mapas",
      intro: "A Cartografia representa o espaço por meio de mapas, plantas, cartas e outras formas de representação. Como a superfície terrestre é muito maior que a folha ou tela, é necessário reduzir distâncias com uma escala e usar convenções para localizar fenômenos.",
      why: "Mapas foram fundamentais para navegação, administração territorial, guerras, planejamento urbano, pesquisas e comunicação. A Cartografia moderna combina observações de campo, matemática, instrumentos, imagens de satélite e sistemas digitais de informação geográfica.",
      origin: "A representação espacial acompanha diferentes civilizações desde a Antiguidade. Não foi inventada por uma única pessoa: técnicas cartográficas foram aperfeiçoadas ao longo dos séculos por navegadores, matemáticos, geógrafos e povos que registravam rotas e territórios. Projeções modernas procuram representar uma Terra aproximadamente esférica em superfícies planas, sempre com alguma distorção.",
      howItWorks: [
        ["Escala", "Relaciona uma distância no mapa à distância correspondente no terreno. Em escala 1:100.000, 1 cm no mapa representa 100.000 cm no terreno."],
        ["Orientação", "A rosa dos ventos e a indicação do norte ajudam a identificar direções."],
        ["Coordenadas", "Latitude mede a posição angular em relação ao Equador; longitude mede a posição em relação ao meridiano de Greenwich."],
        ["Legenda", "Símbolos e cores representam objetos e fenômenos. A legenda explica o significado dessas convenções."],
        ["Projeção", "Toda projeção plana altera alguma propriedade, como área, forma, distância ou direção. A escolha depende da finalidade do mapa."]
      ],
      examples: [
        ["Ler uma escala", "Um mapa tem escala 1:50.000.", "O denominador indica que 1 unidade no mapa corresponde a 50.000 unidades reais. Assim, 1 cm representa 50.000 cm, ou 500 m."],
        ["Distância real", "Duas cidades estão separadas por 4 cm em um mapa de escala 1:100.000.", "D=4×100.000=400.000 cm. Divida por 100.000 para converter em quilômetros: 4 km."],
        ["Distância no mapa", "Uma estrada mede 12 km e o mapa está em escala 1:300.000.", "Converta 12 km para centímetros: 1.200.000 cm. d=1.200.000/300.000=4 cm."],
        ["Converter metros", "Uma praça mede 250 m no terreno. Escala 1:5.000.", "250 m = 25.000 cm. No mapa, d=25.000/5.000=5 cm."],
        ["Comparar escalas", "Mapa A: 1:10.000; mapa B: 1:100.000.", "O mapa A é de escala maior porque seu denominador é menor. Ele tende a mostrar mais detalhes de uma área menor."],
        ["Latitude", "Um ponto está a 12° S.", "A letra S indica hemisfério Sul. A latitude é a distância angular ao sul do Equador."],
        ["Longitude", "Um ponto está a 38° O.", "O significa oeste de Greenwich. A longitude localiza o ponto a oeste do meridiano de referência."],
        ["Orientação", "Uma cidade está a leste de outra no mapa orientado pelo norte.", "Leste corresponde à direita em um mapa convencional com norte para cima. Sempre confira a orientação indicada."],
        ["Interpretar legenda", "Uma linha azul contínua representa rios e uma linha vermelha representa rodovias.", "A legenda permite distinguir fenômenos. Sem ela, não se deve atribuir significado intuitivo às cores."],
        ["Distorção de projeção", "Um mapa-múndi amplia áreas próximas aos polos.", "A projeção pode preservar ângulos e formas locais, mas distorcer áreas. Não conclua que regiões polares são proporcionalmente tão grandes quanto parecem."],
        ["Escolher mapa", "Um município planeja a localização de pontos de ônibus em bairros.", "Uma planta ou mapa em escala grande mostra ruas e quarteirões com maior detalhe; um mapa continental seria inadequado para essa decisão."]
      ],
      mistakes: ["Calcular escala usando unidades diferentes sem converter.", "Confundir escala maior com denominador maior.", "Achar que mapas não possuem distorções.", "Confundir latitude com longitude.", "Ler cores sem consultar a legenda."],
      summary: ["Escala compara mapa e terreno.", "Converta sempre para a mesma unidade.", "Escala grande mostra área menor com mais detalhes.", "Latitude parte do Equador; longitude parte de Greenwich.", "Projeções sempre envolvem escolhas e distorções."],
      flashcards: [["O que significa 1:100.000?", "Uma unidade no mapa representa 100.000 unidades no terreno."], ["O que é latitude?", "Posição angular ao norte ou ao sul do Equador."], ["O que é longitude?", "Posição angular a leste ou oeste de Greenwich."], ["Por que uma projeção distorce?", "Porque representa uma superfície curva em uma superfície plana."]],
      questions: [
        {q:"Em um mapa de escala 1:200.000, uma distância de 3 cm representa:",options:["600 m","6 km","60 km","200 km","3 km"],correct:1,why:"3×200.000=600.000 cm = 6.000 m = 6 km.",whyOptions:["A conversão correta dá 6.000 m.","Correta: 6 km.","É dez vezes maior.","Confunde denominador com distância.","É metade do valor."]},
        {q:"Um mapa na escala 1:10.000, comparado a outro de 1:100.000, geralmente apresenta:",options:["menos detalhe e área menor","mais detalhe e área menor","a mesma área e o mesmo detalhe","mais área e menos detalhe","distâncias reais sem redução"],correct:1,why:"O denominador menor indica escala maior, que representa uma área menor com mais detalhe.",whyOptions:["Inverte a relação.","Correta: maior escala e maior detalhe.","As escalas são diferentes.","Inverte a relação.","Mapa sempre reduz ou generaliza a realidade."]},
        {q:"A latitude de um ponto é medida a partir:",options:["do meridiano de Greenwich","do Equador","do Trópico de Capricórnio exclusivamente","da Linha Internacional de Data","do polo Norte apenas"],correct:1,why:"A latitude mede a posição ao norte ou ao sul do Equador.",whyOptions:["Greenwich é referência para longitude.","Correta: Equador.","Trópicos são paralelos específicos, não a referência geral.","Não é a referência de latitude.","A medição vale para os dois hemisférios."]}
      ],
      sources: [["BIPM — unidades e medidas", "https://www.bipm.org/en/measurement-units/si-base-units"]]
    }),

    "mat-probabilidade": chapter({
      title: "Probabilidade: contar possibilidades e medir a chance de um acontecimento",
      intro: "Probabilidade é a área da Matemática que quantifica a incerteza. Em situações com resultados igualmente possíveis, compara-se o número de resultados favoráveis com o total de resultados possíveis. Em problemas mais complexos, é necessário organizar o espaço amostral e evitar contagens repetidas.",
      why: "O estudo sistemático ganhou força com problemas de jogos de azar e divisão justa de apostas. A Matemática passou a oferecer uma maneira de raciocinar sobre situações incertas, com aplicações atuais em ciência, saúde, seguros, qualidade industrial e análise de dados.",
      origin: "Gerolamo Cardano estudou jogos de azar no século XVI. A correspondência entre Blaise Pascal e Pierre de Fermat, em 1654, ajudou a estruturar a teoria moderna ao discutir problemas de jogos interrompidos e contagem de possibilidades. A teoria foi formalizada e ampliada nos séculos seguintes.",
      howItWorks: [
        ["Defina o experimento", "Descreva claramente o que será realizado: lançar um dado, retirar uma carta, escolher uma pessoa."],
        ["Construa o espaço amostral", "Liste todos os resultados possíveis sem repetir nem deixar possibilidades de fora."],
        ["Defina o evento", "Determine quais resultados atendem ao que a questão pede."],
        ["Verifique a equiprobabilidade", "A fórmula simples de casos favoráveis sobre possíveis exige resultados igualmente prováveis."],
        ["Interprete a resposta", "Probabilidade varia de 0 a 1, ou de 0% a 100%; não garante que o evento ocorrerá em uma tentativa isolada."]
      ],
      examples: [
        ["Lançar uma moeda", "Qual a chance de sair cara em uma moeda equilibrada?", "Ω={cara,coroa}; há 2 resultados igualmente prováveis e 1 favorável. P=1/2=0,5=50%."],
        ["Dado: número par", "Qual a chance de sair número par em um dado comum?", "Ω={1,2,3,4,5,6}; favoráveis={2,4,6}. P=3/6=1/2=50%."],
        ["Dado: número maior que 4", "Qual a chance de obter 5 ou 6?", "Há 2 casos favoráveis em 6 possíveis. P=2/6=1/3≈33,3%."],
        ["Carta de um naipe", "Em um baralho padrão de 52 cartas, qual a chance de retirar um coração?", "São 13 cartas de copas entre 52. P=13/52=1/4=25%."],
        ["Evento complementar", "A chance de chover é estimada em 30%. Qual a chance de não chover, no mesmo modelo?", "P(não chover)=1−0,30=0,70=70%."],
        ["Duas moedas", "Qual a chance de duas moedas equilibradas resultarem em duas caras?", "Os resultados são CC, CK, KC e KK. Apenas CC serve. P=1/4=25%. Também se pode calcular 1/2×1/2."],
        ["Soma de dois dados", "Qual a chance de a soma ser 7?", "Há 36 pares ordenados possíveis. Os favoráveis são (1,6),(2,5),(3,4),(4,3),(5,2),(6,1): seis casos. P=6/36=1/6."],
        ["Retirada sem reposição", "Uma caixa tem 3 bolas vermelhas e 2 azuis. Qual a chance de retirar duas vermelhas sem devolver a primeira?", "Na primeira retirada P=3/5. Depois restam 2 vermelhas em 4 bolas: 2/4. Multiplique: 3/5×2/4=3/10=30%."],
        ["Retirada com reposição", "Na mesma caixa, a primeira bola é devolvida antes da segunda retirada. Qual a chance de duas vermelhas?", "Como a composição volta a ser 3/5 em cada retirada, os eventos são independentes: 3/5×3/5=9/25=36%."],
        ["Escolha de comissão", "De 5 estudantes, serão escolhidos 2. Quantas duplas diferentes podem ser formadas?", "A ordem não importa: AB é a mesma dupla que BA. Use combinação C(5,2)=5!/(2!3!)=10 duplas."],
        ["Chance em porcentagem", "Um sorteio tem 8 resultados equiprováveis e 2 premiados.", "P=2/8=1/4. Para porcentagem, multiplique por 100: 25%. Isso descreve a chance, não uma garantia de prêmio."]
      ],
      mistakes: ["Usar casos favoráveis sobre possíveis quando os resultados não são equiprováveis.", "Contar resultados repetidos ou esquecer pares ordenados.", "Multiplicar probabilidades sem verificar independência ou condição.", "Confundir chance de 50% com garantia de alternância."],
      summary: ["Defina o experimento e o espaço amostral.", "Conte casos favoráveis com cuidado.", "A fórmula clássica exige equiprobabilidade.", "Use complemento para o evento contrário.", "Multiplique probabilidades apenas quando a relação entre eventos permitir."],
      flashcards: [["Qual a fórmula clássica?", "P(A)=n(A)/n(Ω), quando os resultados são equiprováveis."], ["Qual a probabilidade de um evento certo?", "1, ou 100%."], ["Qual a probabilidade do complementar?", "1−P(A)."], ["Quem ajudou a estruturar a teoria moderna em 1654?", "Blaise Pascal e Pierre de Fermat, em correspondência sobre problemas de jogos."]],
      questions: [
        {q:"Em um dado equilibrado, a probabilidade de sair um número primo é:",options:["1/6","1/3","1/2","2/3","5/6"],correct:2,why:"Os primos entre 1 e 6 são 2, 3 e 5: três em seis resultados. P=3/6=1/2.",whyOptions:["Conta somente um caso.","Conta dois casos.","Correta: três casos favoráveis em seis.","Quatro casos não são primos.","Cinco casos não são primos."]},
        {q:"Dois eventos independentes têm probabilidades 0,4 e 0,5. A probabilidade conjunta é:",options:["0,1","0,2","0,4","0,5","0,9"],correct:1,why:"Para eventos independentes, P(A∩B)=0,4×0,5=0,2.",whyOptions:["É a diferença.","Correta: produto das probabilidades.","Repete apenas a primeira chance.","Repete apenas a segunda chance.","É a soma, não o produto."]},
        {q:"Uma urna contém 4 bolas brancas e 6 pretas. A chance de retirar uma bola branca é:",options:["20%","30%","40%","60%","80%"],correct:2,why:"Há 4 favoráveis em 10 bolas: 4/10=0,4=40%.",whyOptions:["Não corresponde à razão.","É a metade da quantidade branca.","Correta: 4/10.","É a proporção de bolas pretas.","Inverte a proporção."]}
      ],
      sources: [["UNICAMP — História da probabilidade", "https://www.ime.unicamp.br/sites/default/files/lem/material/jornal_lem_4.pdf"], ["Cambridge University Press — Pascal e probabilidade", "https://www.cambridge.org/core/books/abs/cambridge-companion-to-pascal/pascals-work-on-probability/AEA81B330C683B06C9D6EC6F07535D99"]]
    }),

    "fis-si": chapter({
      title: "Medidas e grandezas físicas: medição, Sistema Internacional e conversões",
      intro: "A Física descreve fenômenos por meio de grandezas que podem ser medidas ou calculadas. Uma medida precisa de número, unidade e instrumento adequado. Sem uma unidade padronizada, dizer que algo tem “três” não informa se são três metros, três segundos ou três quilogramas.",
      why: "A padronização surgiu da necessidade de comparar resultados entre pessoas, regiões, laboratórios, indústrias e países. Sistemas diferentes de unidades dificultavam comércio, construção e comunicação científica. O Sistema Internacional (SI) fornece uma linguagem comum para expressar medidas.",
      origin: "O sistema métrico desenvolveu-se durante a Revolução Francesa, no final do século XVIII, para substituir unidades locais variadas. O Sistema Internacional foi estabelecido em 1960 pela Conferência Geral de Pesos e Medidas. A revisão aprovada em 2018 e aplicada a partir de 20 de maio de 2019 passou a definir as unidades por constantes fundamentais da natureza.",
      howItWorks: [
        ["Grandeza física", "É uma propriedade que pode ser expressa por uma medida, como comprimento, massa, tempo, temperatura ou corrente elétrica."],
        ["Unidade", "É o padrão usado para expressar o valor da grandeza. No SI, comprimento usa metro (m), massa usa quilograma (kg) e tempo usa segundo (s)."],
        ["Instrumento e resolução", "A régua, balança ou cronômetro possui limitações. A menor divisão e a qualidade do instrumento influenciam a precisão da leitura."],
        ["Grandezas fundamentais e derivadas", "Grandezas fundamentais são definidas como base do sistema. Outras são derivadas por relações matemáticas, como velocidade (m/s) e força (kg·m/s²)."],
        ["Prefixos", "Quilo representa 10³; centi representa 10⁻²; mili representa 10⁻³. O prefixo altera a escala da unidade."],
        ["Análise dimensional", "Verifique se as unidades de uma equação são compatíveis. Não se pode somar diretamente metros com segundos."],
        ["Algarismos significativos", "A escrita de uma medida comunica a resolução adotada. Não se deve apresentar um resultado com precisão muito maior do que os dados permitem."]
      ],
      explanation: [
        ["Grandeza e unidade", "Grandeza é aquilo que se mede; unidade é o padrão usado para expressar a medida. Dizer 5 m comunica comprimento, enquanto 5 s comunica tempo."],
        ["Sete unidades de base", "O SI usa metro (m), quilograma (kg), segundo (s), ampere (A), kelvin (K), mol (mol) e candela (cd) como unidades de base."],
        ["Grandeza derivada", "Velocidade combina comprimento e tempo (m/s); aceleração combina comprimento e tempo ao quadrado (m/s²); força usa kg·m/s²."],
        ["Prefixos decimais", "Quilo corresponde a 10³, centi a 10⁻² e mili a 10⁻³. Eles permitem escrever valores grandes ou pequenos de forma prática."],
        ["Precisão e exatidão", "Precisão está relacionada à repetibilidade e resolução das medidas; exatidão diz respeito à proximidade do valor medido em relação ao valor de referência."],
        ["Algarismos significativos", "São os dígitos que comunicam a precisão de uma medida. O registro não deve sugerir mais informação do que o instrumento permite."],
        ["Análise dimensional", "As unidades funcionam como uma verificação algébrica. Se uma expressão destinada a calcular distância terminar em segundos, há incompatibilidade."]
      ],
      formulas: [
        {name:"Velocidade média",expression:"vₘ = Δs / Δt",meaning:"Δs é o deslocamento e Δt é o intervalo de tempo. No SI, a unidade é m/s.",derivation:"Velocidade expressa quanto o deslocamento varia por unidade de tempo. Por isso, divide-se uma grandeza de comprimento por uma de tempo: metro dividido por segundo."},
        {name:"Densidade",expression:"ρ = m / V",meaning:"m é a massa e V é o volume. No SI, kg/m³.",derivation:"Densidade compara a quantidade de massa contida em cada unidade de volume; por isso é definida como massa dividida pelo volume."},
        {name:"Conversão de velocidade",expression:"m/s = (km/h) ÷ 3,6",meaning:"Para passar de km/h para m/s, divide-se por 3,6. No sentido inverso, multiplica-se por 3,6.",derivation:"1 km=1.000 m e 1 h=3.600 s. Logo, 1 km/h=(1.000/3.600) m/s=1/3,6 m/s."}
      ],
      examples: [
        ["Comprimento: km para m", "Converta 3,2 km em metros.", "Quilo significa mil. Portanto, 3,2×1.000=3.200 m. A unidade muda, mas o comprimento físico continua o mesmo."],
        ["Comprimento: cm para m", "Converta 85 cm em metros.", "Como 100 cm=1 m, divida por 100: 85/100=0,85 m."],
        ["Massa: g para kg", "Uma amostra tem 750 g. Expresse em quilogramas.", "1 kg=1.000 g. Então 750/1.000=0,75 kg."],
        ["Tempo: hora para segundo", "Converta 2 h e 15 min em segundos.", "2 h=7.200 s; 15 min=900 s. Some: 7.200+900=8.100 s."],
        ["Velocidade: km/h para m/s", "Converta 72 km/h em m/s.", "Divida por 3,6: 72/3,6=20 m/s. A velocidade representa 20 metros de deslocamento a cada segundo, em média."],
        ["Velocidade: m/s para km/h", "Converta 15 m/s em km/h.", "Multiplique por 3,6: 15×3,6=54 km/h."],
        ["Área: cm² para m²", "Converta 20.000 cm² em metros quadrados.", "Como 1 m=100 cm, então 1 m²=100×100=10.000 cm². Logo, 20.000/10.000=2 m²."],
        ["Volume: litro para m³", "Converta 500 L em metros cúbicos.", "1 m³=1.000 L. Portanto, 500/1.000=0,5 m³."],
        ["Densidade", "Um objeto tem massa de 600 g e volume de 200 cm³.", "ρ=600/200=3 g/cm³. A cada centímetro cúbico do material correspondem 3 gramas."],
        ["Algarismos significativos", "Uma régua registra 12,4 cm. Por que não escrever 12,4000 cm?", "A régua não forneceu informação suficiente para justificar quatro casas adicionais. Acrescentá-las sugere uma precisão que não foi medida."],
        ["Análise dimensional", "Uma fórmula afirma que distância = velocidade × tempo.", "As unidades são (m/s)×s=m. O segundo cancela, restando metro, unidade de comprimento. A dimensão é coerente."],
        ["Instrumento e incerteza", "Uma régua tem divisões de 1 mm. Uma leitura é estimada entre 4,2 e 4,3 cm.", "A menor divisão é 0,1 cm. Não se deve fingir que a leitura tem precisão ilimitada; registre conforme a resolução e a técnica do instrumento."]
      ],
      mistakes: ["Converter área e volume como se fossem comprimentos simples.", "Esquecer de converter todas as unidades antes de usar uma fórmula.", "Confundir massa com peso.", "Acrescentar casas decimais sem justificativa experimental.", "Achar que precisão do aparelho é a mesma coisa que exatidão do resultado."],
      summary: ["Toda medida deve ter número e unidade.", "SI: m, kg, s, A, K, mol e cd são unidades de base.", "Unidades derivadas surgem de relações entre grandezas.", "Converta unidades antes de calcular.", "Use análise dimensional para testar a coerência de fórmulas."],
      flashcards: [["Qual é a unidade SI de comprimento?", "Metro (m)."], ["Qual é a unidade SI de massa?", "Quilograma (kg)."], ["Como converter km/h em m/s?", "Dividir por 3,6."], ["O que é uma grandeza derivada?", "Uma grandeza definida por combinação matemática de grandezas fundamentais."]],
      questions: [
        {q:"Uma velocidade de 90 km/h corresponde a:",options:["9 m/s","18 m/s","25 m/s","30 m/s","36 m/s"],correct:2,why:"90÷3,6=25 m/s.",whyOptions:["Fator de conversão incorreto.","Resultado insuficiente.","Correta: 25 m/s.","Multiplicação indevida.","Conversão invertida."]},
        {q:"A unidade de velocidade no SI é:",options:["km","m/s","kg","m²","s²"],correct:1,why:"Velocidade é comprimento dividido por tempo: m/s.",whyOptions:["km é comprimento.","Correta: m/s.","kg é massa.","m² é área.","s² é tempo ao quadrado."]},
        {q:"Se 1 m = 100 cm, então 1 m² corresponde a:",options:["10 cm²","100 cm²","1.000 cm²","10.000 cm²","100.000 cm²"],correct:3,why:"A conversão é aplicada às duas dimensões: 100×100=10.000 cm².",whyOptions:["Potência insuficiente.","Esquece a segunda dimensão.","Ainda está abaixo do resultado.","Correta: 100²=10.000.","É dez vezes maior."]}
      ],
      sources: [["BIPM — Unidades de base do SI", "https://www.bipm.org/en/measurement-units/si-base-units"], ["BIPM — Brochura do SI, 9ª edição, revisão de 2026", "https://www.bipm.org/en/si-brochure-9"]]
    }),

    "qui-transformacoes": chapter({
      title: "Química: transformações físicas e químicas da matéria",
      intro: "A matéria pode sofrer mudanças de estado, forma, tamanho, composição e estrutura. A Química investiga especialmente as transformações em que substâncias são convertidas em outras, mas também compara essas mudanças com fenômenos físicos, como derreter, evaporar e dissolver.",
      why: "Distinguir transformações físicas e químicas é essencial para compreender alimentos, combustíveis, medicamentos, corrosão, tratamento de água, produção industrial e fenômenos ambientais. A classificação ajuda a explicar o que muda e o que permanece no processo.",
      origin: "A distinção moderna foi se consolidando com o desenvolvimento da Química experimental. Antoine Lavoisier ajudou a transformar a química em ciência quantitativa ao estudar reações com medições cuidadosas e formular a conservação da massa em sistemas fechados. A classificação não foi inventada em um único momento: resulta de séculos de investigação.",
      howItWorks: [
        ["Transformação física", "Altera estado, forma ou distribuição da matéria sem produzir necessariamente uma nova substância."],
        ["Transformação química", "Envolve reorganização de átomos e formação de novas substâncias, com propriedades diferentes das iniciais."],
        ["Evidências", "Mudança de cor, formação de gás, precipitado, liberação ou absorção de energia podem indicar reação, mas precisam ser interpretadas no contexto."],
        ["Conservação da massa", "Em sistema fechado, a massa total dos reagentes é igual à massa total dos produtos."],
        ["Energia", "Reações podem liberar energia (exotérmicas) ou absorvê-la (endotérmicas). A energia é transferida, não criada do nada."]
      ],
      explanation: [
        ["Substância", "É um tipo de matéria com composição e propriedades características. Água pura, oxigênio e cloreto de sódio são exemplos."],
        ["Mistura", "É formada por duas ou mais substâncias. Pode ser homogênea, quando apresenta uma fase, ou heterogênea, quando apresenta duas ou mais fases."],
        ["Mudança de estado", "Fusão, solidificação, vaporização, condensação e sublimação alteram o estado físico sem necessariamente alterar a identidade química."],
        ["Reação química", "Reagentes são convertidos em produtos por reorganização de átomos e ligações químicas. A equação representa essa transformação."],
        ["Evidências experimentais", "Gás, precipitado, alteração de cor ou variação de temperatura podem indicar reação; a interpretação depende da situação e de controles."],
        ["Conservação da massa", "Em sistema fechado, a matéria não desaparece: os átomos presentes nos reagentes são redistribuídos nos produtos."],
        ["Energia nas reações", "Uma reação exotérmica transfere energia para o ambiente; uma endotérmica absorve energia do ambiente. A variação depende do sistema e das condições."]
      ],
      formulas: [
        {name:"Conservação da massa",expression:"massa dos reagentes = massa dos produtos",meaning:"Em uma reação realizada em sistema fechado, a massa total se conserva.",derivation:"Os átomos não desaparecem nem surgem na reação química comum; eles se reorganizam. Como a quantidade de cada tipo de átomo é conservada, a massa total também se conserva."}
      ],
      examples: [
        ["Gelo derretendo", "Um cubo de gelo vira água líquida.", "É transformação física: a substância continua sendo água (H₂O), mas muda de estado sólido para líquido."],
        ["Água evaporando", "Uma poça seca após algumas horas de sol.", "A água passa do líquido para o gasoso. Não foi produzida uma substância nova: é uma mudança física."],
        ["Papel rasgado", "Uma folha é dividida em pedaços.", "A forma e o tamanho mudam, mas o material continua sendo papel. É transformação física."],
        ["Papel queimando", "Uma folha entra em combustão e forma cinzas e gases.", "Ocorre transformação química: a celulose reage com o oxigênio e forma novas substâncias."],
        ["Ferro enferrujando", "Um portão de ferro fica exposto à umidade e ao oxigênio.", "A ferrugem é formada por reações químicas envolvendo ferro, oxigênio e água. A composição do material muda."],
        ["Açúcar dissolvido", "Açúcar é misturado à água e deixa de ser visível.", "Em condições comuns, ocorre dissolução física: as moléculas de sacarose se dispersam, mas não se transformam em outra substância."],
        ["Ovo cozido", "A clara transparente fica branca e sólida ao aquecer.", "O aquecimento altera a estrutura das proteínas. Trata-se de transformação química/estrutural, com mudanças difíceis de reverter."],
        ["Leite azedando", "O leite muda de cheiro e sabor após ação de microrganismos.", "Microrganismos transformam componentes do leite, produzindo novas substâncias, como ácido lático. É transformação química."],
        ["Vidro quebrando", "Um copo cai e se parte em fragmentos.", "A composição do vidro permanece; muda a forma. É uma transformação física."],
        ["Reação com liberação de gás", "Vinagre e bicarbonato são misturados e aparecem bolhas.", "A formação de gás é uma evidência de reação química. Os reagentes originam produtos diferentes."],
        ["Conservação de massa", "Em um recipiente fechado, 10 g de reagentes reagem completamente.", "A massa total dos produtos será 10 g, dentro do modelo químico usual. Se houver gás escapando, a medida externa pode parecer menor, porque o sistema não está fechado."]
      ],
      mistakes: ["Classificar uma transformação apenas porque mudou de aparência.", "Achar que dissolução sempre produz uma nova substância.", "Supor que a massa desaparece quando um gás escapa do recipiente.", "Tratar evidências isoladas, como bolhas, como prova automática sem considerar o processo."],
      summary: ["Transformação física muda estado, forma ou dispersão.", "Transformação química forma novas substâncias.", "Átomos se reorganizam nas reações químicas.", "A massa se conserva em sistema fechado.", "Cor, gás, precipitado e energia são pistas a interpretar."],
      flashcards: [["O gelo derretendo é uma transformação de que tipo?", "Física: continua sendo água."], ["A ferrugem é física ou química?", "Química: forma substâncias novas."], ["O que afirma a conservação da massa?", "Em sistema fechado, a massa total dos reagentes é igual à dos produtos."], ["Dissolver açúcar em água forma nova substância?", "Em condições comuns, não; ocorre dispersão das moléculas de açúcar."]],
      questions: [
        {q:"A ferrugem formada em um portão de ferro é classificada como transformação química porque:",options:["o ferro apenas mudou de forma","novas substâncias são formadas pela reação do ferro com componentes do ambiente","a massa desaparece","o portão muda de posição","a água evapora"],correct:1,why:"A corrosão envolve reação química e formação de produtos com propriedades diferentes.",whyOptions:["Mudança de forma seria física.","Correta: há formação de novas substâncias.","A massa se conserva no sistema fechado.","Movimento não é reação química.","Evaporação é mudança física e não explica a ferrugem."]},
        {q:"A dissolução de açúcar em água, em condições comuns, é considerada transformação física porque:",options:["o açúcar é convertido em gás","as moléculas de açúcar se dispersam sem formar outra substância","ocorre combustão","o açúcar se transforma em sal","há alteração dos núcleos atômicos"],correct:1,why:"A sacarose permanece quimicamente a mesma, embora fique distribuída na água.",whyOptions:["Não há produção de gás pela dissolução.","Correta: dispersão sem reação química.","Não há combustão.","Não se forma sal.","Núcleos atômicos não são alterados em mudanças químicas comuns."]},
        {q:"Em um sistema fechado, 20 g de reagentes participam de uma reação completa. A massa total dos produtos será:",options:["menor que 20 g","maior que 20 g","20 g","zero","impossível de prever mesmo no modelo ideal"],correct:2,why:"A conservação da massa mantém a massa total em 20 g no sistema fechado.",whyOptions:["Contraria conservação.","Contraria conservação.","Correta: 20 g.","A matéria não desaparece.","A lei fornece a relação total."]}
      ]
    }),

    "bio-procariota-eucariota": chapter({
      title: "Biologia celular: células procarióticas e eucarióticas",
      intro: "A célula é a unidade básica de organização dos seres vivos. Todos os organismos celulares possuem membrana plasmática, material genético e estruturas responsáveis por atividades vitais, mas diferem na organização interna. A principal distinção inicial é entre células procarióticas e eucarióticas.",
      why: "Compreender a organização celular permite explicar metabolismo, reprodução, hereditariedade, evolução, doenças, produção de energia e funcionamento dos organismos. A divisão entre procariontes e eucariontes ajuda a organizar a diversidade da vida.",
      origin: "O conceito de célula ganhou força com a microscopia. Robert Hooke publicou Micrographia em 1665 e usou o termo cell para estruturas observadas na cortiça. No século XIX, Schleiden e Schwann formularam partes centrais da teoria celular; Rudolf Virchow reforçou a ideia de que células surgem de células preexistentes. A teoria evoluiu com novas descobertas.",
      howItWorks: [
        ["Membrana plasmática", "Delimita a célula e controla a entrada e a saída de substâncias."],
        ["Citoplasma", "É a região interna onde ficam estruturas celulares e ocorrem diversas reações metabólicas."],
        ["Material genético", "DNA contém instruções hereditárias e participa do controle das atividades celulares."],
        ["Procariontes", "Não possuem núcleo delimitado por membrana. O DNA fica em uma região chamada nucleoide; bactérias e arqueias são procariontes."],
        ["Eucariontes", "Possuem núcleo delimitado por envoltório nuclear e organelas membranosas, como mitocôndrias; animais, plantas, fungos e protistas são eucariontes."],
        ["Teoria celular", "Organismos são formados por uma ou mais células; a célula é unidade estrutural e funcional; células surgem de células preexistentes."]
      ],
      explanation: [
        ["Tamanho e complexidade", "Em geral, células procarióticas são menores e possuem organização interna mais simples, mas apresentam grande diversidade metabólica."],
        ["Núcleo", "Na célula eucariótica, o DNA nuclear está envolvido por membrana. No procarionte, não há núcleo membranoso."],
        ["Ribossomos", "Estão presentes em células procarióticas e eucarióticas e participam da síntese de proteínas."],
        ["Parede celular", "Pode estar presente em bactérias, plantas e fungos, mas sua composição difere entre esses grupos."],
        ["Organelas", "Mitocôndrias, retículo endoplasmático e complexo golgiense são exemplos de estruturas membranosas eucarióticas."]
      ],
      examples: [
        ["Identificar uma bactéria", "Uma amostra mostra uma célula sem núcleo membranoso e com DNA na região do nucleoide.", "A organização é procariótica. Bactérias são seres celulares procariontes."],
        ["Identificar uma célula animal", "Uma célula apresenta núcleo, mitocôndrias e retículo endoplasmático.", "É eucariótica, pois possui núcleo envolvido por membrana e organelas membranosas."],
        ["Ribossomos", "Uma célula bacteriana produz proteínas.", "Ela precisa de ribossomos. Portanto, ribossomos não são exclusivos de eucariontes."],
        ["Núcleo e DNA", "Uma célula tem DNA, mas não possui núcleo delimitado por membrana.", "A presença de DNA não define eucarionte. O critério é a organização do núcleo."],
        ["Parede celular vegetal", "Uma célula apresenta parede composta principalmente por celulose.", "A parede celular vegetal ajuda na sustentação e proteção; não deve ser confundida com membrana plasmática."],
        ["Parede bacteriana", "Uma bactéria apresenta parede com peptidoglicano.", "Esse componente é característico de muitas bactérias e difere da parede de plantas e fungos."],
        ["Mitocôndria", "Uma célula realiza respiração aeróbica e possui mitocôndrias.", "A mitocôndria é uma organela eucariótica associada à produção de ATP na respiração celular."],
        ["Organismo unicelular", "Uma bactéria realiza nutrição, crescimento e reprodução como uma única célula.", "Ser unicelular não significa ser simples do ponto de vista funcional: uma célula pode desempenhar todas as funções vitais."],
        ["Organismo pluricelular", "Um animal possui células musculares, nervosas e epiteliais.", "As células são especializadas e atuam de forma integrada, formando tecidos e órgãos."],
        ["Teoria celular", "Um tecido cresce porque suas células se dividem.", "A observação é compatível com a ideia de que novas células surgem de células preexistentes por divisão celular."],
        ["Microscopia histórica", "Hooke observa pequenos compartimentos em uma lâmina de cortiça.", "Ele descreveu estruturas que chamou de células em 1665. A cortiça observada continha paredes de células vegetais mortas, não células vivas completas."]
      ],
      mistakes: ["Achar que procariontes não possuem DNA.", "Afirmar que ribossomos existem apenas em eucariontes.", "Confundir parede celular com membrana plasmática.", "Dizer que toda célula eucariótica possui cloroplasto.", "Tratar a teoria celular como uma descoberta isolada de uma única pessoa."],
      summary: ["Toda célula possui membrana, citoplasma e material genético.", "Procariontes não têm núcleo membranoso.", "Eucariontes têm núcleo e organelas membranosas.", "Ribossomos aparecem nos dois tipos.", "A teoria celular foi construída historicamente com avanços da microscopia."],
      flashcards: [["Quem usou o termo cell em 1665?", "Robert Hooke, ao descrever estruturas da cortiça."], ["Qual a principal diferença entre procarionte e eucarionte?", "Procarionte não possui núcleo membranoso; eucarionte possui."], ["Bactérias têm DNA?", "Sim. O DNA fica na região do nucleoide, sem núcleo membranoso."], ["Ribossomos existem em procariontes?", "Sim, participam da síntese de proteínas."]],
      questions: [
        {q:"Uma célula apresenta DNA em região não delimitada por membrana nuclear. Ela é classificada como:",options:["eucariótica animal","eucariótica vegetal","procariótica","acelular","pluricelular"],correct:2,why:"A ausência de núcleo membranoso caracteriza a organização procariótica.",whyOptions:["Células animais são eucarióticas.","Células vegetais são eucarióticas.","Correta: não há núcleo membranoso.","A célula é uma unidade celular, não um sistema acelular.","Pluricelular descreve o organismo, não o tipo celular."]},
        {q:"A presença de ribossomos em bactérias demonstra que:",options:["todas as células possuem núcleo","ribossomos não são exclusivos de eucariontes","bactérias possuem mitocôndrias","o DNA bacteriano está dentro de um núcleo","toda bactéria é pluricelular"],correct:1,why:"Bactérias possuem ribossomos e realizam síntese proteica sem núcleo membranoso.",whyOptions:["Bactérias não têm núcleo membranoso.","Correta: ribossomos estão em ambos os tipos celulares.","Bactérias não possuem mitocôndrias.","O DNA fica no nucleoide, não em núcleo membranoso.","Bactérias são unicelulares."]},
        {q:"A teoria celular afirma que:",options:["apenas animais são formados por células","células surgem espontaneamente da matéria sem vida","a célula é unidade estrutural e funcional dos seres vivos","todos os seres vivos possuem muitas células","vírus são células procarióticas"],correct:2,why:"A teoria celular reconhece a célula como unidade básica e afirma que células vêm de células preexistentes.",whyOptions:["Plantas, fungos e outros organismos também são celulares.","A teoria clássica rejeita geração espontânea de células.","Correta: unidade estrutural e funcional.","Há organismos unicelulares.","Vírus são acelulares, não procariontes."]}
      ],
      sources: [["National Geographic Education — Teoria celular", "https://education.nationalgeographic.org/resource/cell-theory/"], ["Khan Academy — Cell theory", "https://www.khanacademy.org/science/biology/structure-of-a-cell/cell-theory/a/cell-theory"]]
    })
  };

  lessons["mat-funcao-segundo"] = chapter({
    simple: "Pense em uma situação em que algo cresce até chegar a um ponto máximo e depois começa a diminuir. A função quadrática representa esse tipo de relação por meio de uma parábola.",
    why: "A função quadrática foi desenvolvida para modelar relações em que a variação não é constante. Ela é útil quando uma grandeza cresce e depois diminui, ou diminui e depois cresce, como áreas com perímetro fixo, trajetórias idealizadas e problemas de máximo e mínimo.",
    origin: "Métodos para resolver problemas equivalentes a equações quadráticas já eram conhecidos na Babilônia antiga, por procedimentos numéricos e geométricos. A escrita algébrica simbólica e a fórmula geral foram sendo desenvolvidas ao longo de muitos séculos por diferentes tradições matemáticas; não existe um único inventor da fórmula moderna.",
    howItWorks: [
      ["Modelo e coeficientes", "A expressão f(x)=ax²+bx+c descreve a relação. O coeficiente a determina a concavidade; b e c participam da posição do gráfico."],
      ["Raízes e discriminante", "As raízes satisfazem f(x)=0. O discriminante Δ=b²−4ac indica se há duas, uma ou nenhuma raiz real."],
      ["Vértice e otimização", "O vértice é o ponto de máximo quando a<0 e de mínimo quando a>0. Sua abscissa é xv=−b/(2a)."],
      ["Forma fatorada e forma de vértice", "A forma fatorada destaca as raízes. A forma a(x−h)²+k destaca o vértice (h,k). Cada forma facilita uma leitura diferente do mesmo modelo."],
      ["Condições do modelo", "A interpretação depende do domínio da variável. Tempo, comprimento e quantidade produzida geralmente não podem assumir qualquer valor real."]
    ],
    appendExamples: [
      ["Interpretar os sinais da função", "Considere f(x)=x²−6x+8 e determine em quais intervalos a função é positiva.", "Fatore: f(x)=(x−2)(x−4). As raízes são 2 e 4. Como a=1 é positivo, a parábola abre para cima: fica positiva fora do intervalo entre as raízes e negativa entre 2 e 4."],
      ["Altura máxima de um objeto", "A altura de uma bola é h(t)=−5t²+20t, em metros, com t em segundos. Qual é a altura máxima?", "Como a<0, o vértice é máximo. tᵥ=−20/(2·−5)=2 s. h(2)=−5·4+40=20 m. O modelo estima altura máxima de 20 metros após 2 segundos."],
      ["Comparar aberturas", "Compare f(x)=x², g(x)=2x² e h(x)=0,5x².", "As três parábolas abrem para cima e têm vértice em (0,0). Quanto maior o valor absoluto de a, mais estreita é a parábola: g é mais estreita; h é mais aberta."],
      ["Ler a forma de vértice", "Uma função é f(x)=2(x−3)²−8. Identifique o vértice e o valor mínimo.", "A forma a(x−h)²+k revela diretamente o vértice (h,k). Logo, V=(3,−8). Como a=2 é positivo, −8 é o valor mínimo."],
      ["Resolver por fatoração", "Resolva x²+7x+12=0.", "Procure dois números cujo produto seja 12 e cuja soma seja 7: 3 e 4. Então (x+3)(x+4)=0, de modo que x=−3 ou x=−4. Confira substituindo cada raiz na equação."],
      ["Respeitar o domínio físico", "A área de um retângulo é A(x)=x(10−x), em que x representa um lado e 10−x o outro. Quais valores de x fazem sentido?", "Ambos os lados precisam ser positivos: x>0 e 10−x>0. Portanto, 0<x<10. Valores fora desse intervalo podem existir na expressão algébrica, mas não representam o retângulo descrito."]
    ]
  });

  for (const [id, data] of Object.entries(lessons)) {
    const current = D.lessons[id];
    if (current) {
      const preservedQuestions = Array.isArray(current.questions) && current.questions.length >= 5 &&
        current.questions.every(question => question.options?.length === 5 && question.whyOptions?.length === 5)
        ? current.questions
        : data.questions;
      const { appendExamples, ...lessonData } = data;
      const examples = appendExamples
        ? [...(current.examples || []), ...appendExamples]
        : (lessonData.examples || current.examples || []);
      D.lessons[id] = { ...current, ...lessonData, examples, questions: preservedQuestions };
    } else {
      D.lessons[id] = data;
    }
  }
  D.lessonStandard = {
    title: "Padrão de aula aprofundada",
    minimumExamples: 11,
    sections: ["objetivos e pré-requisitos", "contexto, origem e finalidade", "como funciona", "conceitos e vocabulário", "fórmulas e dedução quando aplicável", "11 ou mais exemplos resolvidos", "erros comuns", "síntese", "flashcards", "questões comentadas", "fontes confiáveis"],
    note: "Os 12 capítulos-modelo mostram o padrão editorial. Os demais tópicos só devem ser marcados como aula completa depois de receber conteúdo específico revisado."
  };
})();