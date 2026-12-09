(function () {
  "use strict";
  const D = window.UNEB_STUDY_DATA;

  D.examResearch = {
    basedOn: ["Vestibular UNEB 2024", "Vestibular UNEB 2025", "Vestibular UNEB 2026"],
    methodNotes: [
      {
        title: "Leitura de texto-base e inferência",
        detail: "Em Português e Literatura, os cadernos recentes apresentam fragmentos literários e textos de apoio. A resposta exige localizar pistas, interpretar escolhas de linguagem e relacionar forma e sentido."
      },
      {
        title: "Cinco alternativas plausíveis",
        detail: "As questões objetivas usam cinco opções (A–E), com apenas uma correta. Treine eliminando alternativas por evidência textual ou por erro de conceito, não por palpites."
      },
      {
        title: "Matemática em situação contextualizada",
        detail: "Problemas podem combinar mais de uma etapa: modelar a situação, selecionar a relação matemática, calcular, interpretar a unidade e conferir se o resultado responde ao que foi perguntado."
      },
      {
        title: "Ciências aplicadas a situações reais",
        detail: "Questões de Física e Ciências da Natureza podem trazer modelos do cotidiano, dados, figuras e grandezas. Primeiro identifique o fenômeno; depois escolha o princípio e confira as unidades."
      },
      {
        title: "Leitura integrada de informações",
        detail: "Gráficos, tabelas, fragmentos, imagens e dados podem integrar o enunciado. Não responda apenas pelo tema geral: extraia a informação exata que sustenta a conclusão."
      },
      {
        title: "Conteúdo literário efetivamente lido",
        detail: "As questões de Literatura podem exigir reconhecimento de personagens, relações, conflitos e sentidos de passagens das obras indicadas. Resumos ajudam na revisão, mas não substituem a leitura."
      }
    ],
    papers: [
      {
        year: "2026",
        title: "Caderno do 1º dia — matriz",
        area: "Português, Literatura, Língua Estrangeira, Ciências Humanas e Redação",
        url: "https://vestibular2026.uneb.br/wp-content/uploads/2026/02/28265-VESTIBULAR-UNEB-2026-1-DIA-1-MATRIZ.pdf",
        sourcePage: "https://vestibular2026.uneb.br/?p=608"
      },
      {
        year: "2026",
        title: "Caderno do 2º dia — matriz",
        area: "Matemática e Ciências da Natureza",
        url: "https://vestibular2026.uneb.br/wp-content/uploads/2026/02/28264-VESTIBULAR-UNEB-2026-2-DIA-1-MATRIZ.pdf",
        sourcePage: "https://vestibular2026.uneb.br/?p=608"
      },
      {
        year: "2025",
        title: "Caderno do 1º dia — matriz (versão Francês)",
        area: "Português, Literatura, Língua Estrangeira, Ciências Humanas e Redação",
        url: "https://vestibular2025.uneb.br/wp-content/uploads/2025/01/24470-VESTIBULAR-3-MATRIZ-Frances.pdf",
        sourcePage: "https://vestibular2025.uneb.br/?p=149"
      },
      {
        year: "2025",
        title: "Caderno do 2º dia — matriz",
        area: "Matemática e Ciências da Natureza",
        url: "https://vestibular2025.uneb.br/wp-content/uploads/2025/01/24469-VESTIBULAR-1-MATRIZ-1.pdf",
        sourcePage: "https://vestibular2025.uneb.br/?p=149"
      },
      {
        year: "2025",
        title: "Página oficial dos espelhos e gabaritos",
        area: "Cadernos dos dois dias e versões de língua estrangeira",
        url: "https://vestibular2025.uneb.br/?p=149",
        sourcePage: "https://vestibular2025.uneb.br/?p=149"
      },
      {
        year: "2024",
        title: "Caderno do 1º dia — matriz",
        area: "Português, Literatura, Língua Estrangeira, Ciências Humanas e Redação",
        url: "https://vestibular2024.uneb.br/wp-content/uploads/2023/12/PROVA-MATRIZ-DIA-1-2-MATRIZ.pdf",
        sourcePage: "https://vestibular2024.uneb.br/2023/12/19/espelhos-das-provas-do-1o-e-2o-dias/"
      },
      {
        year: "2024",
        title: "Página oficial dos espelhos dos dois dias",
        area: "Matrizes de Inglês, Espanhol, Francês e 2º dia",
        url: "https://vestibular2024.uneb.br/2023/12/19/espelhos-das-provas-do-1o-e-2o-dias/",
        sourcePage: "https://vestibular2024.uneb.br/2023/12/19/espelhos-das-provas-do-1o-e-2o-dias/"
      },
      {
        year: "Arquivo",
        title: "Acervo de provas anteriores",
        area: "Cadernos e gabaritos de anos anteriores",
        url: "https://vestibular2022.uneb.br/provas-vestibulares-anteriores/",
        sourcePage: "https://vestibular2022.uneb.br/provas-vestibulares-anteriores/"
      }
    ],
    questionStandard: {
      alternatives: 5,
      labels: ["A", "B", "C", "D", "E"],
      rule: "Uma única alternativa correta. Questões autorais deste site são inspiradas no perfil de leitura, contextualização e raciocínio observado nos cadernos, sem reproduzir enunciados protegidos."
    }
  };

  D.lessons["hist-conjuracoes"] = {
    title: "Conjuração Baiana: crise colonial, desigualdade e projeto de revolução",
    time: "45–60 min",
    intro: "A Conjuração Baiana de 1798, também conhecida como Revolta dos Alfaiates, foi um movimento de contestação à ordem colonial portuguesa na Bahia. Para entendê-la, é necessário relacionar crise econômica, hierarquia social, circulação de ideias iluministas e participação de setores populares.",
    simple: "Imagine uma cidade em que uma parte da população concentra riqueza e poder, enquanto trabalhadores enfrentam preços altos, baixos salários e poucas oportunidades. Nesse cenário, ideias de liberdade e igualdade podem ganhar força. Em Salvador do final do século XVIII, essas tensões ajudaram a alimentar um movimento que questionava o domínio colonial e as desigualdades.",
    explanation: [
      ["Contexto de Salvador", "A cidade era um centro administrativo e comercial importante. A crise econômica, o custo de vida e a desigualdade social compunham o cenário de insatisfação."],
      ["Composição social", "O movimento teve participação de soldados, artesãos, alfaiates e outros homens livres pobres, além de pessoas negras e mestiças. Sua base social foi mais popular do que a da Inconfidência Mineira."],
      ["Ideias políticas", "Circulavam referências ao Iluminismo, à Revolução Francesa e à Revolução Haitiana. Liberdade, igualdade, república e críticas aos privilégios eram temas centrais."],
      ["Projeto de transformação", "As propostas associadas ao movimento incluíam independência, república, liberdade de comércio e mudanças sociais. A defesa da igualdade racial e do fim de distinções de cor tornou o movimento especialmente radical para seu contexto."],
      ["Repressão e memória", "A repressão colonial foi severa. A execução de participantes populares tornou-se parte da memória política da Bahia e da luta contra a ordem escravista e colonial."]
    ],
    levels: [
      ["Fundamento", "Localize Salvador em 1798 e explique por que a crise econômica e a desigualdade contribuíram para a contestação."],
      ["Aprofundamento", "Compare a base social e o alcance das propostas da Conjuração Baiana e da Inconfidência Mineira."],
      ["Vestibular", "Diante de um texto sobre liberdade, igualdade ou república, identifique quais grupos sociais poderiam defender tais princípios e quais limites da ordem colonial estavam sendo questionados."]
    ],
    examApproach: "A prova pode apresentar um texto histórico ou uma interpretação sobre movimentos coloniais e pedir comparação entre projetos políticos. Não confunda a Conjuração Baiana com a Inconfidência Mineira: observe a composição social, a pauta de igualdade e a relação com a escravidão.",
    connections: ["Iluminismo e circulação atlântica de ideias", "Revolução Francesa e Revolução Haitiana", "Sociedade escravista e hierarquias de cor", "História de Salvador e da Bahia"],
    examples: [
      ["Comparação social", "Um movimento reúne sobretudo proprietários e letrados; outro reúne também soldados, artesãos e trabalhadores urbanos.", "A diferença de composição pode influenciar a amplitude das reivindicações e os grupos beneficiados por uma eventual mudança."],
      ["Ideia de república", "Um panfleto critica o governo monárquico e propõe participação política.", "A crítica à monarquia indica um projeto republicano, mas é necessário investigar quem seria incluído na cidadania."],
      ["Igualdade e escravidão", "Um movimento defende igualdade entre pessoas livres, mas não propõe alterar a escravidão.", "A palavra igualdade precisa ser contextualizada: pode haver limites e contradições entre o discurso e a estrutura social."],
      ["Circulação de ideias", "Notícias da Revolução Francesa chegam a Salvador por livros, conversas e redes comerciais.", "Ideias políticas circulam pelo Atlântico e são reinterpretadas conforme as condições locais."],
      ["Leitura de fonte", "Um documento menciona liberdade, república e fim de privilégios.", "A interpretação deve considerar autoria, público, momento histórico e interesses sociais, em vez de ler o documento como uma frase isolada."]
    ],
    mistakes: ["Tratar a Conjuração Baiana como movimento exclusivamente de elite.", "Confundir o movimento de 1798 com a Independência do Brasil de 1822.", "Supor que todas as revoltas coloniais defendiam o mesmo projeto social.", "Usar a palavra igualdade sem perguntar quem seria incluído e quais hierarquias seriam mantidas."],
    summary: ["1798: Salvador, Bahia.", "Movimento popular e urbano, com participação de soldados, artesãos e setores pobres.", "Defendia mudanças políticas e sociais, com referências iluministas e atlânticas.", "A composição social e a pauta de igualdade distinguem o movimento de outras conjurações."],
    flashcards: [["Qual outro nome da Conjuração Baiana?", "Revolta dos Alfaiates."], ["Em que ano ocorreu?", "1798."], ["Qual diferença social importante em relação à Inconfidência Mineira?", "A Conjuração Baiana teve participação popular e de trabalhadores urbanos mais ampla."], ["Que ideias influenciaram o movimento?", "Ideias iluministas, republicanas e experiências revolucionárias atlânticas."], ["Por que analisar a escravidão é importante?", "Porque liberdade e igualdade precisam ser avaliadas em relação às hierarquias raciais e sociais do período."]],
    questions: [
      { q: "A Conjuração Baiana de 1798 distingue-se de movimentos coloniais de perfil mais elitista sobretudo por:", options: ["rejeitar qualquer ideia republicana", "apresentar participação expressiva de setores populares urbanos e reivindicações sociais mais amplas", "defender a manutenção dos monopólios metropolitanos", "ter sido liderada exclusivamente por grandes mineradores", "ser um movimento ocorrido depois da Independência"], correct: 1, why: "A composição social da Conjuração Baiana incluiu soldados, artesãos e trabalhadores, e suas propostas alcançavam questões de liberdade e desigualdade.", whyOptions: ["A alternativa inverte o projeto político do movimento.", "Correta: considera composição social e amplitude das reivindicações.", "A crítica ao domínio colonial e aos privilégios contrariava essa manutenção.", "Essa descrição aproxima-se mais de uma leitura elitizada de outras conjurações.", "O movimento ocorreu em 1798, antes de 1822."] },
      { q: "A circulação de ideias iluministas na Bahia do final do século XVIII deve ser compreendida como:", options: ["cópia automática do pensamento europeu, sem adaptação local", "fenômeno restrito à corte portuguesa", "apropriação de ideias de liberdade e igualdade em meio às tensões da sociedade colonial", "abandono completo das relações atlânticas", "processo posterior à República brasileira"], correct: 2, why: "Ideias circulavam pelo Atlântico, mas eram reinterpretadas de acordo com as condições sociais e políticas da Bahia.", whyOptions: ["Ignora a adaptação histórica das ideias.", "Reduz demais os espaços de circulação.", "Correta: relaciona circulação atlântica e contexto local.", "Contraria a própria circulação de ideias e mercadorias.", "Anacroniza o processo."] },
      { q: "Ao analisar um documento que defende igualdade no contexto de uma sociedade escravista, o historiador deve:", options: ["presumir que todos os grupos tinham direitos iguais", "ignorar a posição social dos autores", "verificar quem seria incluído na noção de igualdade e quais hierarquias eram contestadas", "considerar o texto uma descrição neutra da realidade", "desconsiderar o contexto da época"], correct: 2, why: "A leitura crítica exige confrontar o discurso político com as estruturas sociais e com os grupos que o documento representa.", whyOptions: ["Projeta uma igualdade que não existia.", "A autoria e os interesses são centrais para a crítica documental.", "Correta: pergunta pelos limites e sujeitos do projeto político.", "Documentos têm autoria, intenção e contexto.", "A contextualização é indispensável."] },
      { q: "Uma comparação historicamente consistente entre a Conjuração Baiana e a Inconfidência Mineira deve observar:", options: ["somente a data de realização", "a base social, o contexto econômico e o alcance das propostas", "apenas os nomes dos participantes", "a inexistência de influências externas", "a identidade absoluta entre os dois projetos"], correct: 1, why: "Comparar movimentos exige analisar seus sujeitos, condições e objetivos, evitando reduzir a comparação a uma data.", whyOptions: ["Data isolada não explica o movimento.", "Correta: reúne critérios de comparação históricos.", "Nomes não substituem análise social.", "Ambos dialogaram com ideias que circulavam no mundo atlântico.", "Os projetos não eram idênticos."] },
      { q: "A repressão à Conjuração Baiana revela, entre outros aspectos:", options: ["a neutralidade da administração colonial", "a ausência de conflito social em Salvador", "a reação do poder colonial a propostas que questionavam a ordem política e social", "o reconhecimento imediato da independência", "a extinção da escravidão em 1798"], correct: 2, why: "A repressão demonstra que as autoridades coloniais percebiam o movimento como ameaça à ordem vigente.", whyOptions: ["A repressão mostra posicionamento do poder colonial.", "Havia tensões econômicas e sociais.", "Correta: identifica o conflito entre projeto de mudança e ordem colonial.", "A independência não foi reconhecida naquele momento.", "A escravidão não foi extinta em 1798."] }
    ]
  };

  D.lessons["hist-revolucoes-inglesa-francesa"] = {
    title: "Revolução Francesa: crise do Antigo Regime e transformação política",
    time: "50–65 min",
    intro: "A Revolução Francesa não foi um único acontecimento, mas um processo iniciado em 1789 e marcado por disputas entre grupos sociais e projetos políticos. Para compreendê-la, relacione crise fiscal, desigualdade jurídica, ideias iluministas, participação popular e guerra.",
    simple: "Imagine uma sociedade dividida em grupos com direitos muito diferentes. Alguns pagam a maior parte dos impostos e têm pouca influência política; outros preservam privilégios. Quando a crise aumenta, cresce a pressão por mudanças. Na França do século XVIII, essa tensão ajudou a desencadear a revolução.",
    explanation: [
      ["Antigo Regime", "A sociedade francesa era marcada por ordens e privilégios. Clero e nobreza possuíam vantagens, enquanto o Terceiro Estado reunia grupos socialmente diversos e suportava grande parte dos encargos."],
      ["Crise e 1789", "Dívida do Estado, dificuldades de abastecimento, aumento dos preços e conflito sobre tributação contribuíram para a crise política. A convocação dos Estados Gerais abriu uma disputa sobre representação."],
      ["Etapas e disputas", "A revolução passou por fases distintas: Assembleia Nacional e Constituinte, monarquia constitucional, República, Convenção, Terror, Diretório e ascensão de Napoleão."],
      ["Grupos políticos", "Girondinos e jacobinos não eram blocos homogêneos, mas representavam tendências e alianças diferentes. A participação popular e os sans-culottes influenciaram o processo."],
      ["Legado e limites", "A revolução difundiu princípios de cidadania, soberania e igualdade jurídica, mas direitos políticos e sociais permaneceram limitados para mulheres, pessoas escravizadas e outros grupos."]
    ],
    levels: [
      ["Fundamento", "Explique a relação entre privilégios do Antigo Regime e crise fiscal."],
      ["Aprofundamento", "Diferencie as fases revolucionárias e os projetos políticos em disputa."],
      ["Vestibular", "Interprete um documento ou uma imagem e identifique qual princípio, grupo ou etapa do processo ele expressa."]
    ],
    examApproach: "Questões de vestibular podem apresentar uma declaração de direitos, imagem política ou trecho de fonte. Identifique o contexto, o grupo beneficiado e os limites históricos do princípio defendido.",
    connections: ["Iluminismo e soberania popular", "Independência do Haiti", "Crise do sistema colonial", "Revoluções liberais do século XIX"],
    examples: [
      ["Imposto e privilégio", "Um grupo privilegiado paga menos tributos do que os demais.", "A desigualdade fiscal alimenta o conflito sobre representação e distribuição dos encargos."],
      ["Soberania", "Uma assembleia afirma representar a nação, e não apenas o monarca.", "Há uma mudança na fonte de legitimidade política: a nação passa a ser invocada como sujeito soberano."],
      ["Declaração de direitos", "Um texto afirma que os cidadãos são iguais perante a lei.", "O princípio contesta privilégios jurídicos, mas sua aplicação histórica não foi universal."],
      ["Radicalização", "A guerra externa e a disputa interna aumentam a pressão sobre o governo revolucionário.", "A revolução se radicaliza em meio a conflitos, ameaças e disputas de legitimidade."],
      ["Haiti", "Pessoas escravizadas e libertas mobilizam os ideais de liberdade em uma colônia escravista.", "A Revolução Haitiana mostra a apropriação radical de princípios revolucionários por sujeitos que enfrentavam a escravidão."]
    ],
    mistakes: ["Tratar a Revolução Francesa como evento encerrado em 1789.", "Confundir girondinos e jacobinos como partidos modernos perfeitamente organizados.", "Afirmar que igualdade jurídica significou igualdade social imediata.", "Ignorar a dimensão atlântica, especialmente a Revolução Haitiana."],
    summary: ["1789 marca o início do processo revolucionário.", "A crise fiscal e os privilégios do Antigo Regime contribuíram para a ruptura.", "A revolução teve fases e projetos em disputa.", "Seus princípios tiveram grande impacto, mas sua aplicação foi limitada e conflituosa."],
    flashcards: [["Qual evento marca o início da Revolução Francesa?", "A crise de 1789, com os Estados Gerais, a Assembleia Nacional e a queda da Bastilha no contexto revolucionário."], ["O que era o Terceiro Estado?", "O grupo que reunia a maior parte da população, com composição social diversa."], ["A igualdade jurídica eliminou imediatamente desigualdades sociais?", "Não. Os limites da cidadania e as desigualdades persistiram."], ["Por que o Haiti importa na história atlântica?", "Porque a população escravizada e liberta transformou os ideais de liberdade em luta contra a escravidão e o domínio colonial."]],
    questions: [
      { q: "A crise do Antigo Regime francês relacionava-se, entre outros fatores, à:", options: ["ausência de desigualdade jurídica", "crise fiscal e manutenção de privilégios em uma sociedade hierarquizada", "industrialização completa da França", "inexistência de conflitos sobre representação", "unificação política de todos os grupos sociais"], correct: 1, why: "A crise fiscal e a desigualdade de privilégios contribuíram para a contestação do sistema político e social.", whyOptions: ["A sociedade era profundamente hierarquizada.", "Correta: reúne crise fiscal e privilégios.", "A França ainda não havia concluído a industrialização.", "A disputa por representação foi central.", "Havia projetos e interesses diferentes."] },
      { q: "A Declaração dos Direitos do Homem e do Cidadão expressou uma transformação ao:", options: ["reafirmar a origem divina de todos os privilégios", "defender igualdade jurídica e princípios de cidadania", "restaurar a servidão feudal", "proibir a circulação de ideias políticas", "defender a manutenção integral do absolutismo"], correct: 1, why: "O documento é associado a princípios de liberdade, igualdade jurídica e soberania política.", whyOptions: ["Contraria o sentido do documento.", "Correta: identifica princípios centrais.", "A declaração não propôs a restauração feudal.", "Não corresponde ao conteúdo do documento.", "A revolução contestou o absolutismo."] },
      { q: "A Revolução Haitiana relaciona-se à Revolução Francesa porque:", options: ["foi conduzida para restaurar a escravidão", "se desenvolveu em uma colônia e radicalizou debates sobre liberdade e igualdade", "não teve relação com ideias atlânticas", "ocorreu depois da Primeira Guerra", "foi um movimento exclusivo de proprietários franceses"], correct: 1, why: "A Revolução Haitiana apropriou-se de princípios de liberdade e igualdade em uma luta contra a escravidão e o domínio colonial.", whyOptions: ["O processo foi antiescravista.", "Correta: relaciona revolução, colônia e escravidão.", "Ideias atlânticas e revoluções tiveram circulação.", "É uma datação anacrônica.", "A população escravizada teve papel decisivo."] },
      { q: "Ao afirmar que a Revolução Francesa teve fases distintas, o historiador destaca que:", options: ["os mesmos grupos controlaram o governo durante todo o processo", "não houve mudanças institucionais", "alianças, instituições e projetos políticos se transformaram ao longo do tempo", "a revolução foi somente uma revolta camponesa", "Napoleão governou antes de 1789"], correct: 2, why: "O processo foi marcado por mudanças institucionais, disputas e diferentes governos.", whyOptions: ["O poder mudou de mãos e alianças.", "Houve transformações institucionais profundas.", "Correta: reconhece a natureza processual.", "A participação social foi mais ampla e variada.", "A cronologia está invertida."] },
      { q: "Uma leitura crítica do legado revolucionário deve reconhecer:", options: ["a realização imediata de igualdade social plena", "a ausência de participação popular", "a difusão de princípios de cidadania junto à persistência de exclusões e conflitos", "a volta automática ao feudalismo", "a inexistência de impacto em outras regiões"], correct: 2, why: "A revolução difundiu princípios políticos duradouros, mas não eliminou automaticamente desigualdades e exclusões.", whyOptions: ["Confunde princípio com realização social.", "A participação popular foi importante.", "Correta: combina legado e limites históricos.", "Não descreve o processo.", "O impacto foi amplo, inclusive no mundo atlântico."] }
    ]
  };

  D.lessons["geo-geopolitica"] = {
    title: "Geopolítica e globalização: poder, território e redes",
    time: "45–60 min",
    intro: "Geopolítica estuda como poder, território, recursos, população e estratégia se relacionam no espaço. Globalização intensifica fluxos de mercadorias, capitais, informações e pessoas, mas seus benefícios e custos são distribuídos de forma desigual.",
    simple: "Um produto pode ser desenhado em um país, fabricado com peças de vários outros, montado em outro continente e vendido em uma loja local. Essa rede mostra como economias estão conectadas. Mas quem controla tecnologia, transporte, dinheiro e decisões não ocupa necessariamente a mesma posição.",
    explanation: [
      ["Estado, nação e território", "Estado é uma organização político-jurídica; nação envolve identificação histórica e cultural; território é o espaço sobre o qual relações de poder se exercem. Os conceitos se relacionam, mas não são sinônimos."],
      ["Globalização", "É um processo histórico de intensificação de fluxos e interdependências. A integração não elimina fronteiras, desigualdades ou disputas."],
      ["Divisão internacional do trabalho", "Regiões ocupam posições diferentes nas cadeias produtivas. Tecnologia, financiamento, patentes, mão de obra e recursos naturais influenciam a distribuição de valor."],
      ["Blocos e acordos", "Integrações regionais podem reduzir barreiras e ampliar negociações, mas envolvem assimetrias de poder e interesses nacionais."],
      ["Geopolítica contemporânea", "Disputas por energia, água, minerais, rotas, tecnologia e influência política ajudam a explicar conflitos e alianças."]
    ],
    levels: [
      ["Fundamento", "Defina território, Estado, nação e globalização com exemplos."],
      ["Aprofundamento", "Explique por que conexão econômica não significa igualdade entre países."],
      ["Vestibular", "Interprete mapas, fluxos, notícias e indicadores para reconhecer relações de poder e escalas geográficas."]
    ],
    examApproach: "Questões podem combinar texto de atualidades, mapa ou gráfico. Diferencie o fato apresentado da interpretação: identifique atores, território, recurso, escala e consequência espacial.",
    connections: ["Industrialização e cadeias globais", "Energia e transição energética", "Blocos econômicos", "Migração e redes urbanas"],
    examples: [
      ["Cadeia produtiva", "Um celular utiliza minerais extraídos em um país, componentes fabricados em outro e montagem em um terceiro.", "A produção é transnacional, e o valor agregado depende de tecnologia, propriedade intelectual e controle da cadeia."],
      ["Assimetria", "Dois países participam do comércio global, mas um exporta tecnologia e o outro matérias-primas.", "Ambos estão conectados, porém ocupam posições distintas na divisão internacional do trabalho."],
      ["Território", "Dois países disputam o controle de uma área rica em recursos ou situada em uma rota estratégica.", "A disputa é geopolítica porque envolve poder, localização, recursos e soberania."],
      ["Bloco econômico", "Países negociam redução de tarifas e regras comuns.", "A integração pode ampliar comércio, mas seus efeitos variam conforme a estrutura produtiva de cada país."],
      ["Fluxo de informação", "Uma rede social conecta pessoas em continentes diferentes, enquanto seus dados e servidores são controlados por poucas empresas.", "A circulação global de informação também envolve poder econômico, infraestrutura e regulação."]
    ],
    mistakes: ["Dizer que globalização tornou todos os países iguais.", "Usar Estado, governo, país e nação como sinônimos absolutos.", "Explicar conflitos apenas por religião, ignorando território, recursos e história.", "Confundir integração comercial com ausência de soberania."],
    summary: ["Geopolítica relaciona poder e espaço.", "Globalização aumenta interdependências, sem eliminar desigualdades.", "Cadeias globais distribuem tarefas e valor de forma assimétrica.", "Analise atores, escala, recursos, redes e território."],
    flashcards: [["O que é território?", "Espaço apropriado e organizado por relações de poder."], ["Globalização elimina fronteiras?", "Não. Intensifica fluxos, mas fronteiras e disputas permanecem."], ["O que é divisão internacional do trabalho?", "Distribuição desigual de funções produtivas entre países e regiões."], ["O que observar em uma questão geopolítica?", "Atores, território, recursos, escala, interesses e consequências."]],
    questions: [
      { q: "Uma cadeia produtiva em que projeto, componentes, montagem e venda ocorrem em países diferentes evidencia:", options: ["isolamento econômico", "fim da divisão internacional do trabalho", "integração de redes produtivas em escala global", "desaparecimento das fronteiras", "autossuficiência de todas as economias"], correct: 2, why: "A produção está distribuída entre territórios conectados por redes de comércio, tecnologia e logística.", whyOptions: ["A cadeia depende de conexões.", "A divisão do trabalho permanece e pode se aprofundar.", "Correta: identifica a escala e a integração produtiva.", "Fronteiras e regulações continuam existindo.", "A cadeia mostra interdependência, não autossuficiência."] },
      { q: "A globalização pode ampliar a interdependência econômica e, simultaneamente:", options: ["eliminar todas as diferenças tecnológicas", "manter desigualdades entre países e regiões", "tornar todos os trabalhadores igualmente remunerados", "impedir fluxos financeiros", "extinguir a atuação dos Estados"], correct: 1, why: "Interdependência não significa distribuição igual de poder, renda ou capacidade tecnológica.", whyOptions: ["A desigualdade tecnológica pode persistir.", "Correta: conexão e desigualdade podem coexistir.", "Não há uniformização salarial automática.", "Fluxos financeiros são parte do processo.", "Estados continuam regulando e negociando."] },
      { q: "Em uma análise geopolítica de uma disputa por rota marítima, deve-se considerar:", options: ["somente a religião da população", "localização, circulação comercial, segurança e interesses dos atores", "apenas a temperatura da água", "a ausência de recursos estratégicos", "somente a língua oficial dos países"], correct: 1, why: "A análise geopolítica relaciona posição territorial, circulação, segurança e interesses econômicos e políticos.", whyOptions: ["É uma explicação reducionista.", "Correta: reúne dimensões espaciais e políticas.", "Não explica a disputa geopolítica.", "Contradiz a relevância estratégica da rota.", "É um fator insuficiente isoladamente."] },
      { q: "Estado, nação e território são conceitos:", options: ["idênticos em qualquer contexto", "sem relação entre si", "distintos, embora possam se relacionar na organização política do espaço", "que existem somente em países europeus", "exclusivos da economia digital"], correct: 2, why: "Estado, nação e território têm sentidos diferentes e devem ser diferenciados na análise.", whyOptions: ["A alternativa apaga distinções conceituais.", "Há relações históricas e políticas.", "Correta: preserva diferença e relação.", "São conceitos gerais da Geografia Política.", "Não dependem da economia digital."] },
      { q: "Dois países exportam, mas um concentra patentes e serviços tecnológicos enquanto o outro exporta produtos primários. A situação sugere:", options: ["ausência de comércio internacional", "posições assimétricas na divisão internacional do trabalho", "igualdade absoluta de valor agregado", "fim das cadeias produtivas", "inexistência de relações de poder"], correct: 1, why: "A especialização produtiva e o controle de tecnologia influenciam a distribuição de valor e poder econômico.", whyOptions: ["A situação descreve comércio.", "Correta: mostra especializações e assimetrias.", "O valor agregado não é necessariamente igual.", "As cadeias continuam ativas.", "Relações de poder estruturam a cadeia."] }
    ]
  };

  D.lessons["mat-funcao-segundo"] = {
    title: "Função quadrática: raízes, vértice e interpretação de problemas",
    time: "55–70 min",
    intro: "A função quadrática descreve relações em que uma variável aparece elevada ao quadrado. Ela surge em trajetórias idealizadas, problemas de área, otimização e análise de máximos e mínimos.",
    simple: "Imagine que você tem uma quantidade fixa de cerca e quer montar um retângulo com a maior área possível. A área depende das medidas dos lados; quando uma medida aumenta, a outra diminui. A relação pode formar uma parábola.",
    explanation: [
      ["Forma geral", "f(x) = ax² + bx + c, com a diferente de zero. O coeficiente a controla a concavidade; b e c influenciam a posição do gráfico."],
      ["Concavidade", "Se a > 0, a parábola abre para cima e o vértice é um mínimo. Se a < 0, abre para baixo e o vértice é um máximo."],
      ["Raízes", "São os valores de x para os quais f(x) = 0. Podem ser encontradas por fatoração ou fórmula resolvente quando aplicável."],
      ["Vértice", "A abscissa é xᵥ = −b/(2a). A ordenada é yᵥ = f(xᵥ). O vértice representa o máximo ou mínimo da função."],
      ["Discriminante", "Δ = b² − 4ac. Se Δ > 0, há duas raízes reais distintas; se Δ = 0, uma raiz real dupla; se Δ < 0, não há raízes reais."]
    ],
    levels: [
      ["Fundamento", "Identifique a, b e c e determine a concavidade."],
      ["Aprofundamento", "Calcule raízes, eixo de simetria e vértice; relacione a forma algébrica ao gráfico."],
      ["Vestibular", "Modele uma situação, estabeleça o domínio contextual e interprete o máximo ou mínimo com unidade."]
    ],
    examApproach: "Em problemas contextualizados, não basta encontrar o vértice: explique o que x representa, qual é a unidade de y e se o resultado faz sentido no domínio da situação.",
    connections: ["Geometria e áreas máximas", "Movimento de projéteis em modelo ideal", "Lucro e receita", "Leitura de gráficos"],
    examples: [
      ["Concavidade", "f(x) = 2x² − 8x + 3.", "Como a = 2 > 0, a parábola abre para cima e possui valor mínimo no vértice."],
      ["Raízes", "x² − 5x + 6 = 0.", "Fatorando: (x − 2)(x − 3) = 0. As raízes são 2 e 3."],
      ["Vértice", "f(x) = −x² + 6x + 2.", "xᵥ = −6/[2(−1)] = 3. f(3) = 11. O máximo é 11 quando x = 3."],
      ["Área", "Um retângulo tem lados x e 10 − x.", "A(x) = x(10 − x) = −x² + 10x. O vértice ocorre em x = 5; a área máxima é 25 unidades quadradas."],
      ["Discriminante", "f(x) = 2x² + 2x + 5.", "Δ = 4 − 40 = −36. Não há raízes reais, e o gráfico não cruza o eixo x."]
    ],
    mistakes: ["Confundir coordenada x do vértice com o valor máximo ou mínimo.", "Esquecer de substituir xᵥ na função para obter yᵥ.", "Ignorar o domínio possível da situação.", "Achar que Δ negativo significa que a função não existe: significa apenas que não há raízes reais."],
    summary: ["f(x) = ax² + bx + c.", "a > 0: mínimo; a < 0: máximo.", "Δ = b² − 4ac.", "xᵥ = −b/(2a); yᵥ = f(xᵥ).", "Interprete o resultado no contexto e com a unidade correta."],
    flashcards: [["Quando a parábola abre para cima?", "Quando a > 0."], ["Fórmula da abscissa do vértice?", "xᵥ = −b/(2a)."], ["O que significa Δ < 0?", "A equação não possui raízes reais."], ["O que representa o vértice?", "O máximo ou mínimo da função quadrática."]],
    questions: [
      { q: "A função f(x) = −2x² + 8x − 3 possui:", options: ["concavidade para cima e mínimo", "concavidade para baixo e máximo", "duas retas como gráfico", "concavidade para cima e duas raízes obrigatórias", "gráfico sempre crescente"], correct: 1, why: "O coeficiente a é negativo; a parábola abre para baixo e o vértice representa um máximo.", whyOptions: ["O sinal de a é negativo, não positivo.", "Correta: interpreta o coeficiente principal.", "A função quadrática tem gráfico parabólico.", "O sinal de a não indica concavidade para cima.", "A função cresce e decresce conforme o vértice."] },
      { q: "O vértice de f(x) = −x² + 4x + 1 é:", options: ["(−2, 5)", "(2, 5)", "(4, 1)", "(2, 1)", "(−4, 1)"], correct: 1, why: "xᵥ = −4/[2(−1)] = 2. Substituindo: f(2) = −4 + 8 + 1 = 5.", whyOptions: ["Erra o sinal da abscissa.", "Correta: usa xᵥ e calcula f(xᵥ).", "Confunde coeficientes com coordenadas.", "Não calcula o valor da função no vértice.", "Confunde coeficientes e vértice."] },
      { q: "A equação x² − 7x + 12 = 0 possui raízes:", options: ["1 e 12", "2 e 6", "3 e 4", "−3 e −4", "−2 e −6"], correct: 2, why: "(x − 3)(x − 4) = 0, portanto x = 3 ou x = 4.", whyOptions: ["A soma e o produto não correspondem.", "Produto correto, soma incorreta.", "Correta: soma 7 e produto 12.", "As raízes negativas somariam −7.", "A soma e o produto não correspondem."] },
      { q: "Uma área é modelada por A(x) = −x² + 12x, com domínio 0 ≤ x ≤ 12. A área máxima ocorre em:", options: ["x = 3", "x = 6", "x = 9", "x = 12", "x = 0"], correct: 1, why: "O vértice tem xᵥ = −12/[2(−1)] = 6; como a < 0, esse ponto é máximo.", whyOptions: ["Não corresponde ao vértice.", "Correta: ponto de máximo dentro do domínio.", "É simétrico ao 3, mas não é o vértice.", "A função vale zero na extremidade.", "A função vale zero na extremidade."] },
      { q: "Se Δ = 0 em uma equação quadrática, então:", options: ["não existe solução real", "há duas raízes reais distintas", "há uma raiz real dupla", "a função deixa de ser quadrática", "a parábola não possui vértice"], correct: 2, why: "Δ = 0 indica uma raiz real de multiplicidade dois; a parábola toca o eixo x no vértice.", whyOptions: ["Isso ocorre quando Δ < 0.", "Isso ocorre quando Δ > 0.", "Correta: raiz real dupla.", "O coeficiente a continua diferente de zero.", "Toda função quadrática possui vértice."] }
    ]
  };

  D.lessons["mat-probabilidade"] = {
    title: "Probabilidade: contar possibilidades e interpretar eventos",
    time: "50–65 min",
    intro: "Probabilidade mede a chance de um evento ocorrer em um modelo de resultados possíveis. Para resolver problemas, identifique o espaço amostral, defina o evento e confira se os resultados são equiprováveis.",
    simple: "Ao lançar uma moeda honesta, existem dois resultados possíveis: cara ou coroa. Como ambos têm a mesma chance, a probabilidade de cara é uma possibilidade entre duas.",
    explanation: [
      ["Espaço amostral", "É o conjunto de todos os resultados possíveis de um experimento. No lançamento de um dado comum: {1, 2, 3, 4, 5, 6}."],
      ["Evento", "É um subconjunto do espaço amostral. No dado, obter número par é {2, 4, 6}."],
      ["Regra clássica", "Quando os resultados são equiprováveis, P(A) = número de casos favoráveis / número de casos possíveis."],
      ["Complementar", "P(não A) = 1 − P(A). É útil quando contar o evento contrário é mais simples."],
      ["Contagem", "O princípio multiplicativo conta escolhas sucessivas; arranjos consideram ordem; combinações não consideram ordem. Escolha a ferramenta de acordo com o que o problema distingue."]
    ],
    levels: [
      ["Fundamento", "Liste o espaço amostral e identifique o evento."],
      ["Aprofundamento", "Use contagem organizada, princípio multiplicativo e evento complementar."],
      ["Vestibular", "Justifique por que os casos são equiprováveis e evite contar duas vezes o mesmo resultado."]
    ],
    examApproach: "Antes de calcular, pergunte: a ordem importa? Há repetição? Todos os resultados são igualmente prováveis? A pergunta pede exatamente um evento ou seu complementar?",
    connections: ["Análise combinatória", "Estatística e pesquisa", "Risco e tomada de decisão", "Genética mendeliana"],
    examples: [
      ["Dado", "Qual a probabilidade de sair número par em um dado honesto?", "Há 3 casos favoráveis em 6: P = 3/6 = 1/2 = 50%."],
      ["Complementar", "Qual a probabilidade de não sair 6?", "P(não 6) = 1 − 1/6 = 5/6."],
      ["Duas moedas", "Qual a probabilidade de sair duas caras?", "Os resultados equiprováveis são CC, CK, KC e KK. Apenas CC serve: 1/4."],
      ["Ordem importa", "Escolher presidente e vice entre 5 pessoas diferentes.", "A ordem importa porque os cargos são diferentes: 5 × 4 = 20 possibilidades."],
      ["Ordem não importa", "Escolher 2 representantes entre 5 pessoas.", "A dupla Ana-Beto é a mesma que Beto-Ana; há 5×4/2 = 10 combinações."]
    ],
    mistakes: ["Usar a fórmula clássica quando os resultados não são equiprováveis.", "Contar como diferentes resultados que representam a mesma escolha.", "Ignorar se a ordem importa.", "Confundir probabilidade com frequência observada em uma amostra pequena."],
    summary: ["Espaço amostral: todos os resultados.", "Evento: resultados de interesse.", "P(A) = favoráveis/possíveis quando há equiprobabilidade.", "P(não A) = 1 − P(A).", "Decida se a ordem importa antes de contar."],
    flashcards: [["O que é espaço amostral?", "Conjunto de todos os resultados possíveis."], ["Quando usar a regra clássica?", "Quando os resultados do espaço amostral são equiprováveis."], ["Probabilidade do complementar?", "1 − P(A)."], ["Na escolha de cargos diferentes, a ordem importa?", "Sim, porque os papéis são diferentes."]],
    questions: [
      { q: "Um dado honesto é lançado. A probabilidade de obter número maior que 4 é:", options: ["1/6", "1/3", "1/2", "2/3", "5/6"], correct: 1, why: "Os resultados maiores que 4 são 5 e 6: 2 casos em 6, ou 1/3.", whyOptions: ["Conta apenas um resultado.", "Correta: 2/6 = 1/3.", "Seria 3/6.", "Seria 4/6.", "Seria 5/6."] },
      { q: "Duas moedas honestas são lançadas. A probabilidade de obter exatamente uma cara é:", options: ["1/4", "1/3", "1/2", "3/4", "1"], correct: 2, why: "Os resultados são CC, CK, KC e KK. Exatamente uma cara ocorre em CK e KC: 2/4 = 1/2.", whyOptions: ["Conta só uma das ordens.", "Não corresponde ao espaço amostral equiprovável.", "Correta: considera as duas ordens possíveis.", "É a probabilidade de pelo menos uma cara.", "Seria certeza, o que não ocorre."] },
      { q: "Entre 6 estudantes, serão escolhidos dois representantes sem cargos diferentes. Quantas duplas podem ser formadas?", options: ["12", "15", "30", "36", "6"], correct: 1, why: "A ordem não importa: C(6,2) = 6×5/2 = 15.", whyOptions: ["Conta de forma incompleta.", "Correta: combinações sem considerar ordem.", "Conta pares ordenados.", "Conta escolhas independentes com repetição.", "Conta apenas as pessoas."] },
      { q: "Se a probabilidade de um evento A é 0,28, a probabilidade de seu complementar é:", options: ["0,18", "0,28", "0,62", "0,72", "1,28"], correct: 3, why: "P(não A) = 1 − 0,28 = 0,72.", whyOptions: ["Subtrai de 0,46.", "Repete a probabilidade do evento.", "Erro de subtração.", "Correta: o evento e seu complementar somam 1.", "Probabilidade não pode exceder 1."] },
      { q: "Para escolher presidente e vice entre 5 candidatos distintos, sem permitir que a mesma pessoa ocupe os dois cargos, o número de resultados possíveis é:", options: ["10", "15", "20", "25", "120"], correct: 2, why: "Há 5 escolhas para presidente e 4 para vice: 5×4 = 20. A ordem importa porque os cargos são diferentes.", whyOptions: ["Conta pares sem distinguir cargos.", "Não considera todas as escolhas ordenadas.", "Correta: princípio multiplicativo com cargos distintos.", "Inclui a repetição da mesma pessoa.", "Usa 5!, permutando todos os candidatos."] }
    ]
  };

  D.lessons["fis-newton"] = {
    title: "Leis de Newton: forças, resultante e movimento",
    time: "55–70 min",
    intro: "As Leis de Newton relacionam forças e movimento. Em uma questão, o desafio costuma ser identificar o corpo analisado, representar as forças que atuam nele e escolher os eixos adequados.",
    simple: "Empurrar um carrinho vazio é mais fácil do que empurrar um carrinho carregado. A mesma força pode produzir acelerações diferentes em massas diferentes. Esse é um dos pontos centrais da segunda lei.",
    explanation: [
      ["Primeira lei — inércia", "Se a força resultante é nula, o corpo permanece em repouso ou em movimento retilíneo uniforme. Inércia é a resistência à mudança do estado de movimento."],
      ["Segunda lei", "A força resultante é igual ao produto da massa pela aceleração: ΣF = m·a. A aceleração tem a direção e o sentido da resultante."],
      ["Terceira lei", "Forças de ação e reação têm mesma intensidade e direção, sentidos opostos e atuam em corpos diferentes. Por isso, não se anulam no mesmo diagrama de um corpo."],
      ["Diagrama de corpo livre", "Represente somente as forças que atuam no corpo escolhido: peso, normal, tração, força aplicada, atrito e outras interações."],
      ["Atrito e equilíbrio", "O atrito estático impede o deslizamento até um limite; o cinético atua durante o deslizamento. Equilíbrio translacional exige resultante nula."]
    ],
    levels: [
      ["Fundamento", "Diferencie massa, peso, força resultante e aceleração."],
      ["Aprofundamento", "Desenhe o diagrama de forças e decomponha componentes quando necessário."],
      ["Vestibular", "Relacione forças, geometria, atrito e unidades em uma situação física contextualizada."]
    ],
    examApproach: "Não escolha uma fórmula antes de desenhar o corpo e suas interações. Confira se a pergunta pede uma força, aceleração, massa ou condição de equilíbrio.",
    connections: ["Movimento em plano inclinado", "Elevadores e balanças", "Alavancas e equilíbrio", "Atrito no cotidiano"],
    examples: [
      ["Força resultante", "Uma força de 12 N atua para a direita e outra de 5 N para a esquerda.", "A resultante é 7 N para a direita."],
      ["Segunda lei", "Um corpo de 4 kg recebe resultante de 20 N.", "a = F/m = 20/4 = 5 m/s²."],
      ["Peso", "Uma massa de 6 kg está próxima à superfície terrestre, com g = 10 m/s².", "P = mg = 60 N, dirigido para baixo."],
      ["Terceira lei", "Uma pessoa empurra uma parede.", "A pessoa exerce força sobre a parede; a parede exerce força de mesma intensidade e sentido oposto sobre a pessoa. São forças em corpos diferentes."],
      ["Equilíbrio", "Uma luminária está parada, suspensa por um fio vertical.", "A tração para cima equilibra o peso para baixo; a resultante vertical é nula."]
    ],
    mistakes: ["Somar ação e reação como se atuassem no mesmo corpo.", "Confundir massa em kg com peso em newtons.", "Esquecer a direção e o sentido da força resultante.", "Desenhar a força normal sempre igual ao peso, sem analisar a situação."],
    summary: ["ΣF = 0: repouso ou velocidade constante.", "ΣF = ma: aceleração acompanha a resultante.", "Ação e reação atuam em corpos diferentes.", "Desenhe o diagrama de corpo livre antes de calcular."],
    flashcards: [["Unidade de força no SI?", "Newton (N)."], ["O que diz a segunda lei?", "A força resultante é massa vezes aceleração: ΣF = ma."], ["Ação e reação se anulam no mesmo corpo?", "Não, pois atuam em corpos diferentes."], ["Quando há equilíbrio translacional?", "Quando a força resultante é nula."]],
    questions: [
      { q: "Um corpo de massa 5 kg recebe força resultante horizontal de 15 N. Qual é sua aceleração?", options: ["1 m/s²", "2 m/s²", "3 m/s²", "5 m/s²", "75 m/s²"], correct: 2, why: "Pela segunda lei, a = F/m = 15/5 = 3 m/s².", whyOptions: ["Divide incorretamente.", "Não corresponde à razão F/m.", "Correta: aplica ΣF = ma.", "Confunde força e massa.", "Multiplica força por massa."] },
      { q: "Um livro permanece em repouso sobre uma mesa horizontal. Desprezando outras interações, a força normal da mesa:", options: ["é necessariamente maior que o peso", "equilibra o peso em intensidade", "é a reação ao peso", "atua horizontalmente", "não existe porque o livro está parado"], correct: 1, why: "No equilíbrio vertical, a normal para cima tem mesma intensidade que o peso para baixo. A reação ao peso é a força gravitacional do livro sobre a Terra.", whyOptions: ["Não há motivo para ser maior no caso descrito.", "Correta: resultante vertical nula.", "Normal não é par de ação-reação do peso.", "A normal é perpendicular à superfície.", "Um corpo em repouso pode sofrer forças."] },
      { q: "Ao caminhar, uma pessoa empurra o solo para trás. O solo exerce sobre a pessoa uma força:", options: ["para trás, de menor intensidade", "para frente, de mesma intensidade", "vertical para cima apenas", "nula, pois o solo é imóvel", "igual ao peso da pessoa"], correct: 1, why: "Pela terceira lei, o solo exerce força de mesma intensidade e sentido oposto à força que a pessoa aplica nele.", whyOptions: ["Inverte o sentido e altera a intensidade.", "Correta: par de ação e reação.", "A força de contato tem componente horizontal relevante.", "O solo pode exercer força mesmo sem movimento perceptível.", "Não há relação necessária com o peso."] },
      { q: "Uma caixa de 10 kg é puxada por 40 N para a direita e sofre atrito de 10 N para a esquerda. Sua aceleração é:", options: ["1 m/s² para a direita", "2 m/s² para a direita", "3 m/s² para a direita", "4 m/s² para a direita", "5 m/s² para a esquerda"], correct: 2, why: "A resultante é 40 − 10 = 30 N para a direita. a = 30/10 = 3 m/s².", whyOptions: ["Usa resultante de 10 N.", "Usa resultante de 20 N.", "Correta: calcula resultante e divide pela massa.", "Ignora o atrito.", "Inverte o sentido da resultante."] },
      { q: "Um objeto pode estar em movimento e ter força resultante nula quando:", options: ["está acelerando", "sua velocidade muda de direção", "se move em linha reta com velocidade constante", "a massa é zero", "a força peso deixa de existir"], correct: 2, why: "A primeira lei admite movimento retilíneo uniforme quando a resultante é nula.", whyOptions: ["Aceleração exige resultante não nula.", "Mudança de direção significa aceleração.", "Correta: MRU tem aceleração zero.", "Não é condição física necessária.", "O peso continua atuando."] }
    ]
  };

  D.lessons["qui-mol"] = {
    title: "Mol e estequiometria: proporções nas reações químicas",
    time: "55–70 min",
    intro: "Estequiometria usa a equação química balanceada para relacionar quantidades de reagentes e produtos. O mol é uma unidade de quantidade de matéria; a proporção entre coeficientes permite calcular massas, mols e volumes.",
    simple: "Uma receita informa quantidades proporcionais de ingredientes. Se você dobra a receita, precisa dobrar os ingredientes. Uma reação química também tem proporções: a equação balanceada funciona como a receita da transformação.",
    explanation: [
      ["Mol", "Um mol contém aproximadamente 6,02 × 10²³ entidades elementares. A massa molar indica quantos gramas correspondem a um mol da substância."],
      ["Equação balanceada", "Os coeficientes indicam proporções em quantidade de matéria. A equação precisa conservar o número de átomos de cada elemento."],
      ["Relação massa–mol", "n = m/M, em que n é quantidade de matéria, m é massa e M é massa molar. Verifique as unidades."],
      ["Reagente limitante", "É o reagente que se consome primeiro e determina a quantidade máxima de produto. O reagente em excesso sobra."],
      ["Rendimento", "Rendimento percentual = quantidade obtida / quantidade teórica × 100%. O rendimento real pode ser menor que o teórico."]
    ],
    levels: [
      ["Fundamento", "Balanceie a equação e calcule massas molares."],
      ["Aprofundamento", "Converta massa em mol e use a proporção entre coeficientes."],
      ["Vestibular", "Identifique reagente limitante, excesso, pureza ou rendimento em um problema contextualizado."]
    ],
    examApproach: "Em problemas de várias etapas, escreva a equação balanceada, converta os dados para mol, aplique a proporção e só depois volte para a unidade pedida.",
    connections: ["Combustão e energia", "Produção industrial", "Química ambiental", "Reagentes em laboratório"],
    examples: [
      ["Massa molar", "A água tem fórmula H₂O.", "M = 2×1 + 16 = 18 g/mol."],
      ["Quantidade de matéria", "Uma amostra contém 36 g de água.", "n = m/M = 36/18 = 2 mol."],
      ["Proporção da reação", "2 H₂ + O₂ → 2 H₂O. Há 4 mol de H₂ e O₂ em excesso.", "A proporção H₂:H₂O é 2:2; 4 mol de H₂ podem formar 4 mol de H₂O."],
      ["Limitante", "Na reação 2 H₂ + O₂ → 2 H₂O, há 4 mol de H₂ e 1 mol de O₂.", "1 mol de O₂ exige 2 mol de H₂. O O₂ é limitante e forma 2 mol de água; sobram 2 mol de H₂."],
      ["Rendimento", "A produção teórica é 10 g, mas foram obtidos 8 g.", "Rendimento = 8/10 × 100% = 80%."]
    ],
    mistakes: ["Usar coeficientes de equação não balanceada.", "Confundir massa molar com quantidade de matéria.", "Escolher o limitante comparando apenas as massas, sem converter e comparar proporções.", "Esquecer a unidade final."],
    summary: ["n = m/M.", "Balanceie antes de fazer proporções.", "Coeficientes relacionam mols.", "Limitante determina o máximo produto.", "Rendimento = real/teórico × 100%."],
    flashcards: [["O que é um mol?", "Quantidade de matéria que contém aproximadamente 6,02 × 10²³ entidades."], ["Fórmula para calcular mol a partir da massa?", "n = m/M."], ["O que determina o reagente limitante?", "A proporção estequiométrica e a quantidade disponível."], ["Como calcular rendimento?", "Quantidade real dividida pela teórica, multiplicada por 100%."]],
    questions: [
      { q: "A massa molar da água (H₂O), considerando H = 1 e O = 16 g/mol, é:", options: ["16 g/mol", "17 g/mol", "18 g/mol", "19 g/mol", "34 g/mol"], correct: 2, why: "H₂O possui dois átomos de H e um de O: 2×1 + 16 = 18 g/mol.", whyOptions: ["Ignora o hidrogênio.", "Soma apenas um hidrogênio.", "Correta: considera os três átomos.", "Soma indevidamente mais uma unidade.", "Dobra toda a massa molar."] },
      { q: "Quantos mols existem em 44 g de CO₂, cuja massa molar é 44 g/mol?", options: ["0,5 mol", "1 mol", "2 mol", "22 mol", "44 mol"], correct: 1, why: "n = m/M = 44/44 = 1 mol.", whyOptions: ["Divisão incorreta.", "Correta: 44 g correspondem a 1 mol.", "Multiplica a massa por dois.", "Confunde gramas com mols.", "Usa a massa como quantidade de matéria."] },
      { q: "Na reação N₂ + 3 H₂ → 2 NH₃, a proporção em mol entre H₂ e NH₃ é:", options: ["1:1", "1:2", "2:3", "3:2", "3:1"], correct: 3, why: "Os coeficientes indicam 3 mol de H₂ para 2 mol de NH₃.", whyOptions: ["Não corresponde aos coeficientes.", "Inverte a razão.", "Usa coeficientes diferentes.", "Correta: H₂:NH₃ = 3:2.", "Ignora o produto."] },
      { q: "Uma reação teria produção teórica de 50 g, mas produziu 40 g. O rendimento é:", options: ["10%", "20%", "40%", "80%", "125%"], correct: 3, why: "Rendimento = 40/50 × 100% = 80%.", whyOptions: ["É a diferença em gramas expressa incorretamente.", "É a perda percentual, não o rendimento.", "Confunde massa obtida e rendimento.", "Correta: razão entre real e teórico.", "Inverte a divisão."] },
      { q: "Em uma reação, o reagente limitante é aquele que:", options: ["sempre tem a maior massa inicial", "não participa da transformação", "é consumido primeiro segundo a proporção balanceada", "fica integralmente em excesso", "determina a cor do produto"], correct: 2, why: "O limitante se esgota primeiro e determina a quantidade máxima de produto.", whyOptions: ["Massa não determina sozinha o limitante.", "Participa e é consumido.", "Correta: definição estequiométrica.", "Essa é a característica do reagente em excesso.", "Cor não define limitante."] }
    ]
  };

  D.lessons["bio-mendel"] = {
    title: "Genética mendeliana: alelos, genótipos e probabilidade",
    time: "55–70 min",
    intro: "A genética mendeliana descreve padrões de transmissão de características. Para resolver cruzamentos, diferencie gene, alelo, genótipo e fenótipo, e organize os gametas possíveis.",
    simple: "Imagine que cada pessoa recebe uma versão de um gene de cada progenitor. Em um modelo simples, essas duas versões formam o genótipo. A característica observável pode depender da combinação dos alelos e também do ambiente.",
    explanation: [
      ["Gene e alelo", "Gene é uma unidade funcional de informação hereditária; alelos são versões de um gene em um mesmo locus."],
      ["Genótipo e fenótipo", "Genótipo é a constituição genética considerada; fenótipo é o conjunto de características observáveis, influenciado por genes e ambiente."],
      ["Dominância", "Em dominância completa, um alelo dominante mascara a expressão do recessivo no heterozigoto. Dominante não significa melhor, mais frequente ou mais forte."],
      ["Primeira lei de Mendel", "Em um modelo de herança monogênica, os dois alelos de um gene se separam na formação dos gametas; cada gameta recebe um deles."],
      ["Probabilidade", "O quadro de Punnett organiza combinações possíveis. As proporções dependem das hipóteses do modelo e de eventos reprodutivos considerados independentes."]
    ],
    levels: [
      ["Fundamento", "Diferencie homozigoto, heterozigoto, dominante e recessivo."],
      ["Aprofundamento", "Monte cruzamentos e calcule probabilidades genotípicas e fenotípicas."],
      ["Vestibular", "Leia árvores genealógicas, reconheça hipóteses e não extrapole o modelo mendeliano quando há herança complexa."]
    ],
    examApproach: "A questão pode fornecer uma história familiar e pedir probabilidade. Declare as hipóteses (dominância completa, alelos, genótipos possíveis), monte os gametas e só então calcule a chance.",
    connections: ["Meiose e formação de gametas", "Probabilidade", "Evolução e variabilidade", "Interação genótipo-ambiente"],
    examples: [
      ["Homozigoto", "AA possui dois alelos iguais.", "É homozigoto dominante no modelo de dominância completa."],
      ["Heterozigoto", "Aa possui dois alelos diferentes.", "É heterozigoto; em dominância completa, expressa o fenótipo dominante."],
      ["Cruzamento Aa × Aa", "Cada progenitor forma gametas A e a.", "As combinações são AA, Aa, aA e aa: 1/4 AA, 1/2 Aa e 1/4 aa."],
      ["Probabilidade recessiva", "Em Aa × Aa, qual a chance de aa?", "Há uma combinação aa em quatro equiprováveis: 25%."],
      ["Ambiente", "Duas plantas com genótipos semelhantes crescem sob luz diferente.", "O fenótipo pode variar porque a expressão das características também depende do ambiente."]
    ],
    mistakes: ["Dizer que dominante é o alelo mais comum na população.", "Confundir genótipo com fenótipo.", "Tratar todo caráter humano como mendeliano simples.", "Esquecer que cada gameta recebe apenas um alelo de cada par."],
    summary: ["Gene: informação hereditária; alelos: versões.", "Genótipo: constituição; fenótipo: característica observável.", "Aa × Aa produz proporção genotípica 1:2:1 no modelo simples.", "Recessivo aparece em aa na dominância completa."],
    flashcards: [["O que é heterozigoto?", "Indivíduo com dois alelos diferentes para um gene."], ["Genótipo e fenótipo são iguais?", "Não. Genótipo é a constituição genética; fenótipo é a característica observável."], ["Em Aa × Aa, chance de aa?", "25%."], ["Alelo dominante é sempre mais frequente?", "Não. Dominância não informa frequência populacional."]],
    questions: [
      { q: "No cruzamento Aa × Aa, considerando dominância completa e gametas equiprováveis, a chance de descendente aa é:", options: ["0%", "25%", "50%", "75%", "100%"], correct: 1, why: "As combinações possíveis são AA, Aa, aA e aa. Uma em quatro é aa.", whyOptions: ["Há uma possibilidade recessiva.", "Correta: uma combinação em quatro.", "Essa é a frequência de heterozigotos.", "Essa é a frequência fenotípica dominante.", "Não são todos os descendentes aa."] },
      { q: "Um indivíduo Aa é classificado como:", options: ["homozigoto dominante", "homozigoto recessivo", "heterozigoto", "haploide", "sem alelos"], correct: 2, why: "A e a são alelos diferentes; portanto, o indivíduo é heterozigoto.", whyOptions: ["AA seria homozigoto dominante.", "aa seria homozigoto recessivo.", "Correta: alelos distintos.", "A notação diploide mostra dois alelos.", "Todo indivíduo desse modelo possui alelos."] },
      { q: "Em um modelo mendeliano simples, a segregação dos alelos ocorre durante:", options: ["a digestão", "a formação dos gametas por meiose", "a tradução no ribossomo", "a respiração celular", "a fecundação de forma aleatória sem meiose"], correct: 1, why: "A separação dos alelos está associada à segregação dos cromossomos homólogos na meiose.", whyOptions: ["Não é processo digestivo.", "Correta: relaciona Mendel à meiose.", "Tradução produz proteínas.", "Respiração não separa alelos.", "Gametas são formados antes da fecundação."] },
      { q: "A afirmação “o alelo dominante é sempre o mais frequente na população” é:", options: ["correta em todos os casos", "correta somente em humanos", "incorreta, pois dominância não determina frequência", "correta quando há meiose", "incorreta porque alelos dominantes não existem"], correct: 2, why: "Dominância descreve relação de expressão em heterozigotos, não frequência do alelo na população.", whyOptions: ["Não há essa regra universal.", "Não depende da espécie dessa forma.", "Correta: separa expressão e frequência.", "Meiose não implica frequência maior.", "Alelo dominante existe em modelos de dominância."] },
      { q: "Duas plantas geneticamente semelhantes apresentam alturas diferentes em ambientes com condições distintas. Isso ilustra:", options: ["ausência de material genético", "influência ambiental sobre o fenótipo", "mudança obrigatória no número de cromossomos", "impossibilidade de herança", "que genótipo e fenótipo são sinônimos"], correct: 1, why: "O fenótipo resulta da interação entre constituição genética e condições ambientais.", whyOptions: ["O material genético continua presente.", "Correta: reconhece a interação genótipo-ambiente.", "Não há evidência de alteração cromossômica.", "A herança continua existindo.", "Os conceitos são diferentes."] }
    ]
  };

  D.lessons["port-text-coesao"] = {
    title: "Coesão e coerência: como as partes do texto constroem sentido",
    time: "40–55 min",
    intro: "Coesão é a ligação linguística entre partes de um texto. Coerência é a organização de sentidos que torna o texto compreensível e consistente. As duas se relacionam, mas não são a mesma coisa.",
    simple: "Imagine uma sequência de peças de um quebra-cabeça. A coesão ajuda a encaixar as peças com palavras como “portanto”, “além disso” e pronomes. A coerência faz a imagem final ter sentido.",
    explanation: [
      ["Referência", "Pronomes e expressões retomam ou antecipam elementos. Identifique a quem ou a que cada expressão se refere."],
      ["Substituição e elipse", "Uma palavra pode ser substituída por outra expressão; um termo pode ser omitido quando o contexto permite recuperá-lo."],
      ["Conectores", "Expressam relações como causa, consequência, oposição, condição, concessão e adição. O valor depende do contexto."],
      ["Progressão temática", "Cada parte precisa acrescentar informação ou desenvolver a ideia anterior, sem repetição vazia ou mudança abrupta."],
      ["Coerência", "Depende de compatibilidade entre informações, conhecimento de mundo, contexto, objetivo e progressão argumentativa. Um conector correto não salva uma contradição lógica."]
    ],
    levels: [
      ["Fundamento", "Identifique pronomes, conectores e palavras retomadas."],
      ["Aprofundamento", "Explique o valor semântico de conectores e detecte ambiguidades."],
      ["Vestibular", "Analise como uma escolha linguística altera a relação entre ideias e a interpretação global do texto."]
    ],
    examApproach: "A UNEB pode pedir o sentido de uma expressão no contexto ou a relação entre períodos. Substitua mentalmente o conector por uma paráfrase e veja se a relação lógica permanece.",
    connections: ["Argumentação e redação", "Interpretação de textos", "Figuras de linguagem", "Variação linguística"],
    examples: [
      ["Adição", "“A escola ampliou a biblioteca. Além disso, criou clubes de leitura.”", "Além disso acrescenta uma informação ao argumento anterior."],
      ["Oposição", "“O projeto é econômico; entretanto, exige manutenção.”", "Entretanto introduz uma ressalva ou contraste."],
      ["Causa", "“A rua alagou porque os bueiros estavam obstruídos.”", "Porque introduz a causa do alagamento."],
      ["Conclusão", "“Os dados mostram aumento da demanda; portanto, o serviço deve ser ampliado.”", "Portanto introduz uma conclusão derivada das informações anteriores."],
      ["Referência", "“Ana encontrou Beatriz quando ela saía da escola.”", "O pronome ela pode gerar ambiguidade; reescrever o período torna a referência explícita."]
    ],
    mistakes: ["Escolher conectores apenas para parecer formal.", "Usar “portanto” quando o período seguinte apresenta oposição, não conclusão.", "Não verificar o referente de pronomes.", "Confundir texto com muitos conectores com texto coerente."],
    summary: ["Coesão liga linguisticamente as partes.", "Coerência organiza o sentido global.", "Conectores indicam relações lógicas.", "Referentes precisam ser claros.", "Progressão temática acrescenta informação relevante."],
    flashcards: [["Coesão é o quê?", "Ligação linguística entre partes do texto."], ["Coerência é o quê?", "Consistência e organização do sentido global."], ["Entretanto indica qual relação?", "Oposição ou contraste."], ["Portanto costuma introduzir o quê?", "Conclusão ou consequência."], ["Qual problema existe em “Ana falou com Bia quando ela chegou”?", "Ambiguidade do referente do pronome ela."]],
    questions: [
      { q: "No período “O projeto é relevante; entretanto, exige investimento”, o conector entretanto expressa:", options: ["causa", "conclusão", "oposição ou ressalva", "finalidade", "explicação"], correct: 2, why: "Entretanto introduz uma ideia que contrasta ou limita a anterior.", whyOptions: ["Causa seria indicada por porque.", "Conclusão seria indicada por portanto.", "Correta: introduz ressalva.", "Finalidade seria indicada por para que.", "Explicação exigiria outra relação."] },
      { q: "A frase “Os estudantes estudaram bastante. Portanto, foram à biblioteca” apresenta problema porque:", options: ["portanto expressa adição", "a relação de conclusão entre as ideias não está claramente justificada", "biblioteca é um substantivo", "não há verbo", "o ponto final é proibido"], correct: 1, why: "O conector anuncia consequência ou conclusão, mas a segunda informação não decorre logicamente da primeira sem contexto adicional.", whyOptions: ["Portanto não expressa adição.", "Correta: o problema é a relação lógica.", "A classe gramatical não causa o problema.", "Há verbos nas duas orações.", "A pontuação não é o problema central."] },
      { q: "Em “Mariana conversou com Paula quando ela chegou”, ocorre:", options: ["ambiguidade referencial", "ausência de sujeito em todas as orações", "relação de causa explícita", "conclusão necessária", "erro de concordância"], correct: 0, why: "O pronome ela pode retomar Mariana ou Paula; o referente não está claro.", whyOptions: ["Correta: o pronome tem dois referentes possíveis.", "Há sujeitos possíveis nas orações.", "Quando indica tempo, não causa.", "Não há conector conclusivo.", "A concordância não é o problema."] },
      { q: "Qual opção apresenta uma relação de causa?", options: ["Embora chovesse, saiu.", "A rua alagou porque os bueiros estavam obstruídos.", "Além disso, plantaram árvores.", "Portanto, a proposta foi aprovada.", "Ou a escola amplia, ou mantém o serviço."], correct: 1, why: "Porque introduz a causa do alagamento.", whyOptions: ["Embora indica concessão.", "Correta: relação causal explícita.", "Além disso indica adição.", "Portanto indica conclusão.", "Ou... ou indica alternância."] },
      { q: "Um texto pode ter conectores bem empregados e ainda ser incoerente quando:", options: ["usa pronomes", "apresenta ideias contraditórias ou incompatíveis", "possui parágrafos", "tem título", "apresenta exemplos"], correct: 1, why: "A presença de elementos coesivos não garante consistência lógica das informações.", whyOptions: ["Pronomes podem contribuir para a coesão.", "Correta: incoerência resulta de incompatibilidade de sentidos.", "Parágrafos organizam o texto.", "O título não determina coerência sozinho.", "Exemplos podem sustentar argumentos."] }
    ]
  };

  D.essayWorkshop = {
    examContract: {
      title: "O que a UNEB espera na prova",
      summary: "Nos cadernos recentes consultados, a proposta solicita texto dissertativo-argumentativo, em modalidade escrita e norma-padrão, a partir de textos motivadores. Os comandos exigem defesa de ponto de vista por argumentos, coesão e coerência. As instruções de 2025 e 2026 indicam entre 20 e 30 linhas.",
      points: [
        "Leia o comando inteiro: identifique tema, recorte, verbo de comando e tipo textual solicitado.",
        "Use os textos motivadores como base de compreensão, não como frases para copiar.",
        "Apresente uma tese clara e desenvolva argumentos que respondam ao recorte do tema.",
        "Organize introdução, desenvolvimento e conclusão, mas adapte o número de parágrafos ao planejamento.",
        "Respeite o limite indicado no caderno, a norma-padrão e as instruções da folha.",
        "Não use texto decorado ou pré-fabricado: as instruções oficiais preveem nota zero para redação pré-fabricada ou fora do tema."
      ],
      rubric: [
        ["Domínio da escrita formal em língua portuguesa", 3.0],
        ["Entendimento do tema proposto", 2.5],
        ["Seletividade de informação, criatividade e organização dos argumentos", 2.5],
        ["Capacidade de conclusão com propostas coerentes", 2.0]
      ],
      caveat: "O barema do edital 2027 deve prevalecer em caso de diferença entre edições. Os cadernos de anos anteriores servem para observar comandos e estilo, não para substituir as instruções da edição atual."
    },
    types: [
      {
        id: "dissertativo",
        name: "Dissertativo-argumentativo",
        role: "Formato central para treinar a redação da UNEB.",
        purpose: "Defender um ponto de vista sobre um tema, articulando tese, argumentos, evidências e conclusão.",
        structure: ["Introdução: contextualização + recorte + tese.", "Desenvolvimento: argumento, explicação, exemplo ou evidência e vínculo com a tese.", "Conclusão: síntese coerente e encaminhamento/proposta quando pertinente."],
        example: "Tema: acesso à leitura. Tese possível: ampliar bibliotecas é necessário, mas a política precisa combinar acervo, mediação de leitura e acesso territorial.",
        perspective: "Pode defender a prioridade da escola, do poder público, da comunidade ou de políticas integradas. O essencial é justificar a perspectiva e não apenas declarar uma opinião."
      },
      {
        id: "expositivo",
        name: "Dissertativo-expositivo",
        role: "Importante para aprender a explicar um tema com clareza; não substitui automaticamente o formato argumentativo pedido na prova.",
        purpose: "Apresentar informações, conceitos, causas, processos e relações sem necessariamente defender uma tese polêmica.",
        structure: ["Apresentação do assunto.", "Organização por definição, classificação, causa, consequência ou comparação.", "Síntese das informações."],
        example: "Explicar como funciona a transição energética, distinguindo fontes renováveis, armazenamento e desafios de infraestrutura.",
        perspective: "O foco é informar com precisão. Se o comando pedir posicionamento, será necessário acrescentar uma tese e argumentação."
      },
      {
        id: "narrativo",
        name: "Narrativo",
        role: "Tipo textual para compreender relatos, contos, crônicas narrativas e textos motivadores.",
        purpose: "Relatar acontecimentos em uma sequência temporal, com personagens, narrador, espaço e conflito.",
        structure: ["Situação inicial.", "Complicação ou conflito.", "Desenvolvimento das ações.", "Desfecho e efeitos do acontecimento."],
        example: "Uma estudante narra sua experiência ao tentar acessar uma biblioteca distante de sua comunidade.",
        perspective: "O narrador pode ser personagem ou observador. A narrativa pode ilustrar uma questão social, mas não atende por si só a uma proposta dissertativo-argumentativa."
      },
      {
        id: "descritivo",
        name: "Descritivo",
        role: "Tipo textual para observar caracterização e construção de imagens.",
        purpose: "Apresentar atributos, estados, ambientes, pessoas, objetos ou sensações.",
        structure: ["Apresentação do elemento descrito.", "Seleção de características relevantes.", "Organização espacial, sensorial ou avaliativa."],
        example: "Descrever uma biblioteca pública: localização, iluminação, acervo, acessibilidade e uso comunitário.",
        perspective: "A descrição pode ser objetiva ou subjetiva. Em uma argumentação, use-a como recurso para caracterizar uma situação, não como texto inteiro se o comando pedir defesa de ponto de vista."
      },
      {
        id: "injuntivo",
        name: "Injuntivo ou instrucional",
        role: "Tipo textual presente em manuais, instruções, regras e orientações.",
        purpose: "Orientar o leitor a executar uma ação ou seguir um procedimento.",
        structure: ["Objetivo da orientação.", "Passos ordenados.", "Condições, alertas e resultado esperado."],
        example: "Orientar como solicitar um livro em uma biblioteca: localizar o catálogo, apresentar documento e registrar o empréstimo.",
        perspective: "É útil para reconhecer verbos no imperativo e sequência de procedimentos. Uma proposta de redação argumentativa não deve ser transformada em manual."
      }
    ],
    genres: [
      {
        name: "Artigo de opinião",
        detail: "Gênero argumentativo assinado, geralmente destinado a um público de jornal, revista ou portal. Apresenta uma posição autoral e argumentos.",
        use: "Treine a tese, a seleção de evidências e a antecipação de objeções."
      },
      {
        name: "Editorial",
        detail: "Texto institucional que expressa a posição de um veículo ou organização sobre um assunto relevante.",
        use: "Observe como uma tese é sustentada por argumentos e como a voz institucional se diferencia da autoria individual."
      },
      {
        name: "Carta aberta",
        detail: "Texto dirigido publicamente a uma pessoa, instituição ou grupo, com interlocutor identificado e objetivo público.",
        use: "Treine destinatário, contexto, posicionamento e justificativas; só use esse formato se o comando solicitar."
      },
      {
        name: "Crônica",
        detail: "Gênero breve que pode partir de uma situação cotidiana e desenvolver reflexão, humor, crítica ou sensibilidade.",
        use: "Observe a relação entre narrativa, descrição e reflexão, sem confundir gênero com tipo textual."
      },
      {
        name: "Resenha crítica",
        detail: "Apresenta uma obra ou produto cultural e formula avaliação justificada.",
        use: "Treine síntese, critérios de avaliação e evidências da própria obra."
      },
      {
        name: "Reportagem",
        detail: "Gênero jornalístico que desenvolve um assunto com apuração, fontes, dados, contextualização e múltiplas vozes.",
        use: "Treine distinguir informação, dado, opinião da fonte e interpretação do jornalista."
      }
    ],
    perspectives: [
      {
        id: "educacional",
        name: "Perspectiva educacional e cultural",
        question: "Quais valores, hábitos ou representações são aprendidos e reproduzidos?",
        thesis: "A prevenção depende de formação contínua para reconhecer desigualdades, respeitar direitos e rejeitar comportamentos violentos.",
        arguments: ["A escola participa da formação de convivência e cidadania.", "A educação crítica ajuda a questionar estereótipos naturalizados.", "Ações contínuas produzem aprendizagem mais consistente do que campanhas isoladas."],
        caution: "Não atribua à escola, sozinha, a responsabilidade de resolver violência estrutural."
      },
      {
        id: "institucional",
        name: "Perspectiva institucional e de direitos",
        question: "Quais serviços, leis e mecanismos precisam funcionar para garantir proteção?",
        thesis: "A efetividade dos direitos depende da integração entre prevenção, acolhimento, investigação e proteção.",
        arguments: ["Direitos formais precisam de canais acessíveis e equipes preparadas.", "A atuação em rede pode reduzir falhas de encaminhamento.", "Informação clara permite que as pessoas conheçam serviços e garantias."],
        caution: "Evite dizer que a existência de uma lei, por si só, eliminou o problema."
      },
      {
        id: "socioeconomica",
        name: "Perspectiva socioeconômica e territorial",
        question: "Como renda, mobilidade, moradia e desigualdades territoriais interferem no acesso a direitos?",
        thesis: "A desigualdade no acesso a serviços e oportunidades aprofunda vulnerabilidades e exige políticas territorialmente acessíveis.",
        arguments: ["Distância e custo de deslocamento podem dificultar o acesso à rede de apoio.", "Autonomia econômica e acesso a serviços influenciam as condições de proteção.", "Políticas precisam considerar diferenças entre centros urbanos, periferias e áreas rurais."],
        caution: "Não trate pessoas de baixa renda como responsáveis pela violência; analise barreiras estruturais sem estigmatizar grupos."
      },
      {
        id: "tecnologica",
        name: "Perspectiva tecnológica e midiática",
        question: "Como plataformas, informação e tecnologia ampliam ou dificultam o acesso a direitos?",
        thesis: "Tecnologia pode ampliar informação e denúncia, mas exige segurança, privacidade e inclusão digital.",
        arguments: ["Canais digitais podem difundir informação e facilitar serviços.", "Desinformação e exposição indevida podem aumentar riscos.", "Soluções digitais devem coexistir com atendimento presencial acessível."],
        caution: "Não afirme que aplicativos substituem redes presenciais, profissionais e políticas públicas."
      }
    ],
    lineModel: {
      theme: "Feminicídio no Brasil: a educação como caminho de combate à violência",
      note: "Modelo autoral para estudar a construção do texto, não para memorizar ou reproduzir. A prova exige resposta própria ao tema e os cadernos oficiais alertam contra redações pré-fabricadas.",
      paragraphs: [
        {
          label: "Introdução — contextualização e tese",
          lines: [
            ["No Brasil, a violência letal contra mulheres não pode ser compreendida como um fato isolado.", "Apresenta o problema sem começar com uma frase pronta ou dado inventado. Delimita o assunto."],
            ["Ela se relaciona a relações de poder que, historicamente, limitaram a autonomia feminina.", "Oferece uma interpretação social do problema. A expressão 'se relaciona' evita reduzir todas as causas a um único fator."],
            ["Embora existam instrumentos legais de proteção, a existência formal de direitos não garante sua efetivação.", "Introduz uma concessão: reconhece avanços legais e mostra o limite entre norma e realidade."],
            ["Nesse cenário, a educação preventiva e a atuação articulada do Estado são caminhos complementares de enfrentamento.", "Fecha a introdução com uma tese que anuncia dois eixos de desenvolvimento."]
          ]
        },
        {
          label: "Desenvolvimento 1 — argumento educacional",
          lines: [
            ["Em primeiro lugar, a escola pode contribuir para formar relações baseadas no respeito e na igualdade.", "Abre o primeiro argumento e deixa claro o foco do parágrafo."],
            ["Isso ocorre porque o ambiente escolar também participa da construção de valores e formas de convivência.", "Explica o mecanismo; não se limita a repetir que a educação é importante."],
            ["Quando direitos, consentimento e resolução não violenta de conflitos são discutidos com responsabilidade,", "Apresenta exemplos de conteúdos que tornam o argumento concreto."],
            ["crianças e jovens podem reconhecer comportamentos discriminatórios antes que sejam naturalizados.", "Explicita a consequência esperada da formação crítica."],
            ["Por isso, ações pedagógicas contínuas tendem a ser mais consistentes do que campanhas isoladas.", "Compara estratégias e reforça a ideia de continuidade."],
            ["A prevenção, contudo, precisa respeitar a idade dos estudantes e contar com profissionais preparados.", "Acrescenta uma condição importante, evitando uma defesa simplista."]
          ]
        },
        {
          label: "Desenvolvimento 2 — argumento institucional",
          lines: [
            ["Além da formação, é necessário reconhecer que a educação não interrompe, sozinha, situações de risco já instaladas.", "Apresenta o segundo eixo e estabelece limite para o argumento anterior."],
            ["Pessoas em situação de violência precisam encontrar serviços capazes de acolher relatos sem culpabilização.", "Desloca o foco para a proteção concreta e o atendimento."],
            ["Para isso, escolas, unidades de saúde, assistência social e segurança pública devem manter fluxos de encaminhamento.", "Mostra quais instituições podem compor a rede, sem atribuir a uma só o problema."],
            ["A articulação permite reconhecer sinais, orientar a busca por apoio e reduzir falhas no atendimento.", "Explica a utilidade prática da integração."],
            ["Também é necessário divulgar informações acessíveis sobre direitos e canais de proteção.", "Acrescenta uma medida complementar e ligada ao tema."],
            ["Desse modo, prevenção cultural e resposta institucional deixam de atuar como iniciativas separadas.", "Fecha o desenvolvimento sintetizando a relação entre os dois eixos."]
          ]
        },
        {
          label: "Conclusão — encaminhamento coerente",
          lines: [
            ["Portanto, enfrentar o feminicídio exige combinar transformação cultural e proteção efetiva.", "Retoma a tese sem copiar a introdução literalmente."],
            ["As secretarias de educação devem oferecer formação continuada aos profissionais e apoiar projetos pedagógicos sobre respeito e direitos.", "Define um agente e uma ação diretamente ligada ao argumento educacional."],
            ["Paralelamente, o poder público precisa fortalecer serviços de acolhimento e protocolos seguros de encaminhamento.", "Apresenta a segunda frente, coerente com o argumento institucional."],
            ["As escolas e comunidades podem divulgar esses serviços sem expor pessoas em situação de violência.", "Detalha uma forma de participação comunitária com cuidado à privacidade."],
            ["As medidas devem receber acompanhamento, recursos e avaliação periódica de seus resultados.", "Acrescenta condições de execução e continuidade, evitando uma proposta vaga."],
            ["Assim, a educação contribui para mudar mentalidades, enquanto a rede pública atua para proteger vidas.", "Conclui relacionando os dois eixos da tese e fecha o raciocínio."]
          ]
        }
      ]
    },
    introductionAlternatives: [
      {
        perspective: "Histórica",
        text: "A construção histórica das relações de gênero ajuda a explicar por que a violência contra mulheres permanece como desafio social.",
        explanation: "Abre com contextualização histórica. Use apenas se conseguir desenvolver a relação entre passado e presente, sem generalizações."
      },
      {
        perspective: "Institucional",
        text: "A existência de normas de proteção representa um avanço, mas sua efetividade depende de políticas públicas acessíveis e articuladas.",
        explanation: "Começa pela diferença entre direito formal e implementação. É adequada a temas sobre políticas e cidadania."
      },
      {
        perspective: "Educacional",
        text: "A formação para o respeito e para a igualdade é parte essencial da prevenção de práticas discriminatórias.",
        explanation: "Começa diretamente pelo eixo educativo. Precisa ser seguida de uma tese mais completa e de exemplos concretos."
      },
      {
        perspective: "Socioeconômica",
        text: "A garantia de direitos não depende apenas de sua previsão legal, mas também das condições materiais para acessá-los.",
        explanation: "Destaca barreiras de acesso. Só utilize quando o tema permitir discutir desigualdade territorial, renda ou serviços."
      }
    ],
    practiceThemes: [
      {
        year: "2026",
        theme: "Feminicídio no Brasil: a educação como caminho de combate à violência",
        url: "https://vestibular2026.uneb.br/wp-content/uploads/2026/02/28265-VESTIBULAR-UNEB-2026-1-DIA-1-MATRIZ.pdf",
        focus: "Articular educação, prevenção e responsabilidade institucional."
      },
      {
        year: "2025",
        theme: "O papel da inovação tecnológica na transição energética",
        url: "https://vestibular2025.uneb.br/wp-content/uploads/2025/01/24470-VESTIBULAR-3-MATRIZ-Frances.pdf",
        focus: "Discutir inovação, fontes renováveis, desafios e limites da tecnologia."
      },
      {
        year: "2024",
        theme: "Doenças psicológicas e sua relação com o estilo de vida da atualidade",
        url: "https://vestibular2024.uneb.br/wp-content/uploads/2023/12/PROVA-MATRIZ-DIA-1-2-MATRIZ.pdf",
        focus: "Relacionar hábitos, condições sociais, trabalho, saúde e responsabilidade coletiva."
      }
    ]
  };

  D.studyMethod = {
    title: "Método UNEB: estudar, recuperar, aplicar e revisar",
    cycles: [
      ["Pré-teste", "Antes da aula, responda 3 perguntas diagnósticas. Isso revela o que você já sabe e ativa conhecimentos prévios."],
      ["Aprendizagem guiada", "Leia o conceito, veja um exemplo simples e reconstrua a explicação sem copiar."],
      ["Prática em camadas", "Resolva exercícios básicos, depois problemas com mais etapas e, por fim, questões contextualizadas."],
      ["Recuperação ativa", "Feche a explicação e tente lembrar conceitos, passos e relações. Só depois confira."],
      ["Correção de erros", "Classifique cada erro: lacuna conceitual, leitura apressada, cálculo, unidade, interpretação de gráfico ou distração."],
      ["Revisão espaçada", "Retome o assunto no dia seguinte, após alguns dias e novamente na semana seguinte. Antecipe a revisão quando errar."],
      ["Simulado e análise", "Faça questões misturadas e analise não apenas a nota, mas o raciocínio que levou aos erros."]
    ],
    errorTypes: [
      ["Conceito", "Não compreendeu a regra ou definição."],
      ["Interpretação", "Não identificou o que o enunciado realmente pediu."],
      ["Procedimento", "Sabia o conceito, mas escolheu uma sequência de resolução inadequada."],
      ["Cálculo", "Montou corretamente, mas errou uma operação."],
      ["Unidade e escala", "Não converteu unidades ou leu a escala incorretamente."],
      ["Atenção", "Ignorou uma condição, exceção ou palavra-chave."]
    ]
  };
})();