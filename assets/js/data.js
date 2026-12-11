(function () {
  const t = (id, title, summary) => ({ id, title, summary: summary || "" });
  const m = (title, items) => ({ title, topics: items });
  const subjects = [
    {
      id: "portugues", name: "Língua Portuguesa", area: "Linguagens", icon: "Aa",
      description: "Leitura, interpretação, funcionamento da língua e variação linguística.",
      modules: [
        m("Estudos de texto", [
          t("port-text-modalidades", "Modalidades: verbal, não verbal e falado"),
          t("port-text-tipologias", "Tipologias: descrição, narração, argumentação e injunção"),
          t("port-text-generos", "Gêneros textuais, suportes e função social"),
          t("port-text-funcoes", "Níveis e funções da linguagem"),
          t("port-text-denotacao", "Denotação, conotação e figuras de linguagem"),
          t("port-text-discurso", "Discurso direto, indireto e indireto livre"),
          t("port-text-coesao", "Coesão: anáfora, catáfora, dêixis, elipse e conectores"),
          t("port-text-coerencia", "Coerência e relações entre as partes do texto"),
          t("port-text-intertextualidade", "Intertextualidade: paráfrase, paródia e citação")
        ]),
        m("Estudos gramaticais", [
          t("port-ortografia", "Ortografia vigente no Brasil"),
          t("port-palavras", "Classificação, estrutura, formação e flexão das palavras"),
          t("port-frase-oracao", "Frase, oração e período"),
          t("port-termos", "Termos da oração e suas funções"),
          t("port-sintaxe", "Relações sintático-semânticas entre orações"),
          t("port-concordancia", "Concordância verbal e nominal"),
          t("port-regencia", "Regência verbal e nominal"),
          t("port-colocacao", "Colocação pronominal"),
          t("port-crase", "Crase"),
          t("port-pontuacao", "Pontuação")
        ]),
        m("Variação linguística", [
          t("port-variacao-geografica", "Variação geográfica: regional, urbana e rural"),
          t("port-variacao-social", "Variação sociocultural"),
          t("port-variacao-situacional", "Variação estilística, formalidade e adequação"),
          t("port-variacao-historica", "Variação histórica da língua")
        ])
      ]
    },
    {
      id: "literatura", name: "Literatura Brasileira", area: "Linguagens", icon: "L",
      description: "Escolas literárias, contexto histórico, leitura e interpretação das obras indicadas.",
      modules: [
        m("Panorama histórico-literário", [
          t("lit-colonial", "Produção literária no Brasil Colonial"),
          t("lit-seculo-xix", "Literatura do século XIX após a Independência"),
          t("lit-modernismo", "Semana de Arte Moderna"),
          t("lit-romance-30", "Romance de 30"),
          t("lit-geracao-45", "Geração de 1945"),
          t("lit-pos-64", "Geração pós-1964"),
          t("lit-contemporanea", "Tendências contemporâneas da literatura brasileira")
        ]),
        m("Obras indicadas no Anexo III", [
          t("lit-torto-arado", "Torto Arado — Itamar Vieira Júnior"),
          t("lit-olhos-dagua", "Olhos D’água — Conceição Evaristo"),
          t("lit-cadernos-negros", "Cadernos Negros (volume 32) — org. Esmeralda Ribeiro e Márcio Barbosa"),
          t("lit-casa-misterio", "A Casa do Mistério ou A Casa do Renascimento — Gildeci de Oliveira Leite"),
          t("lit-niketche", "Niketche: uma história de poligamia — Paulina Chiziane"),
          t("lit-capitaes", "Capitães da Areia — Jorge Amado"),
          t("lit-contos-indigenas", "Contos Indígenas Brasileiros — Daniel Munduruku"),
          t("lit-laboratorio", "Laboratório de Incertezas — Wesley Correia"),
          t("lit-dia-bonito", "Dia Bonito pra Chover — Lívia Natalia"),
          t("lit-orixas", "Orixás em Cordel — Bule Bule")
        ])
      ]
    },
    {
      id: "redacao", name: "Redação", area: "Linguagens", icon: "✎",
      description: "Planejamento, argumentação, coesão e conclusão conforme o barema da UNEB.",
      modules: [
        m("Construção do texto", [
          t("red-leitura-tema", "Leitura da proposta e delimitação do tema"),
          t("red-tese", "Tese e ponto de vista"),
          t("red-introducao", "Introdução: contextualização e apresentação da tese"),
          t("red-desenvolvimento", "Desenvolvimento: argumentos, evidências e repertório"),
          t("red-coesao", "Coesão, coerência e progressão temática"),
          t("red-conclusao", "Conclusão coerente com o percurso argumentativo"),
          t("red-revisao", "Revisão gramatical e reescrita")
        ]),
        m("Critérios da UNEB", [
          t("red-barema-lingua", "Domínio da escrita formal — 3,0 pontos"),
          t("red-barema-tema", "Entendimento do tema — 2,5 pontos"),
          t("red-barema-argumentos", "Seleção de informações e organização dos argumentos — 2,5 pontos"),
          t("red-barema-conclusao", "Conclusão com propostas coerentes — 2,0 pontos")
        ])
      ]
    },
    {
      id: "ingles", name: "Língua Estrangeira — Inglês", area: "Linguagens", icon: "EN",
      description: "Selecione esta trilha se Inglês foi o idioma escolhido na inscrição.",
      modules: [
        m("Compreensão de textos", [
          t("eng-textos-verbais", "Interpretação de textos verbais"),
          t("eng-textos-visuais", "Interpretação de textos não verbais")
        ]),
        m("Conhecimentos linguísticos", [
          t("eng-substantivos", "Substantivos: plural, gênero, contáveis e não contáveis"),
          t("eng-possessivos", "Formas possessivas e modificadores do nome"),
          t("eng-artigos", "Artigos e demonstrativos"),
          t("eng-adjetivos", "Adjetivos: comparativo, superlativo e indefinidos"),
          t("eng-numerais", "Numerais cardinais e ordinais"),
          t("eng-pronomes", "Pronomes pessoais, possessivos, reflexivos, indefinidos, interrogativos e relativos"),
          t("eng-verbos", "Verbos: modos, tempos, auxiliares, modais e irregulares"),
          t("eng-voz", "Voz ativa e passiva; gerúndio"),
          t("eng-discurso", "Discurso direto e indireto; sentenças condicionais"),
          t("eng-adverbios", "Advérbios e expressões adverbiais"),
          t("eng-relacoes", "Preposições e conjunções"),
          t("eng-derivacao", "Prefixação e sufixação"),
          t("eng-semantica", "Semântica: sinonímia e antonímia")
        ])
      ]
    },
    {
      id: "espanhol", name: "Língua Estrangeira — Espanhol", area: "Linguagens", icon: "ES",
      description: "Selecione esta trilha se Espanhol foi o idioma escolhido na inscrição.",
      modules: [
        m("Compreensão e interpretação", [
          t("esp-textos-verbais", "Textos verbais"),
          t("esp-textos-visuais", "Textos não verbais")
        ]),
        m("Conhecimentos linguísticos", [
          t("esp-nomes", "Substantivos e adjetivos: gênero, número e grau; apócope"),
          t("esp-determinantes", "Artigos, possessivos, demonstrativos, indefinidos e numerais"),
          t("esp-pronomes", "Pronomes pessoais"),
          t("esp-verbos", "Verbos pessoais e não pessoais; modo, tempo e aspecto"),
          t("esp-perifrasis", "Verbos regulares, irregulares e perífrases verbais"),
          t("esp-adverbios", "Advérbios e locuções adverbiais"),
          t("esp-conjuncoes", "Conjunções e locuções conjuntivas"),
          t("esp-oracao", "Oração: tipos e elementos constituintes"),
          t("esp-semantica", "Semântica: sinonímia e antonímia"),
          t("esp-ortografia", "Ortografia: acentuação tônica e gráfica"),
          t("esp-divergencias", "Divergências léxicas")
        ])
      ]
    },
    {
      id: "frances", name: "Língua Estrangeira — Francês", area: "Linguagens", icon: "FR",
      description: "Selecione esta trilha se Francês foi o idioma escolhido na inscrição.",
      modules: [
        m("Compreensão de textos", [
          t("fra-textos-verbais", "Textos verbais"),
          t("fra-textos-visuais", "Textos não verbais")
        ]),
        m("Conhecimentos linguísticos", [
          t("fra-nomes", "Substantivos e adjetivos: estrutura, formação e flexão"),
          t("fra-determinativos", "Artigos, possessivos, demonstrativos e numerais"),
          t("fra-pronomes", "Pronomes relativos, pessoais, en e y"),
          t("fra-preposicoes", "Preposições, advérbios e conjunções usuais"),
          t("fra-indicatif", "Indicatif: présent, imparfait e passé composé"),
          t("fra-passado-futuro", "Passé récent, futur simple e futur proche"),
          t("fra-imperativo", "Impératif e formas nominais: infinitif, participe présent e gérondif"),
          t("fra-frases", "Tipos de frase: afirmativa, interrogativa, negativa e restritiva"),
          t("fra-comparativa", "Frases comparativas"),
          t("fra-semantica", "Semântica: sinonímia e antonímia")
        ])
      ]
    },
    {
      id: "historia", name: "História e Atualidades", area: "Ciências Humanas", icon: "H",
      description: "Processos históricos em diferentes temporalidades, relações de poder e transformações sociais.",
      modules: [
        m("1. Antiguidade", [
          t("hist-antiguidade", "Sociedades da Antiguidade Oriental e Ocidental"),
          t("hist-poder-antigo", "Relações de poder, cultura e economia na Antiguidade")
        ]),
        m("2. Mundo medieval", [
          t("hist-feudalismo", "Estrutura e funcionamento do mundo feudal"),
          t("hist-mundo-islamico", "Formação, domínio e expansão do mundo muçulmano")
        ]),
        m("3. Modernidade e colonização", [
          t("hist-modernidade", "Construção da modernidade ocidental nos séculos XV e XVI"),
          t("hist-expansao", "Expansão marítima e comercial europeia"),
          t("hist-colonizacao", "Conquista e colonização europeia da América, África e Ásia"),
          t("hist-estados-modernos", "Formação dos Estados Modernos europeus"),
          t("hist-colonial-portugues", "Brasil no sistema colonial português"),
          t("hist-salvador", "Administração colonial e fundação da cidade do Salvador"),
          t("hist-invasoes", "Presença francesa e holandesa no Brasil")
        ]),
        m("4. Revoluções burguesas", [
          t("hist-iluminismo", "Iluminismo"),
          t("hist-revolucoes-inglesa-francesa", "Revoluções Inglesa e Francesa"),
          t("hist-independencias", "Independência das Treze Colônias e independências latino-americanas"),
          t("hist-haiti", "Revolução do Haiti"),
          t("hist-conjuracoes", "Inconfidência Mineira e Conjuração Baiana"),
          t("hist-napoleao-corte", "Guerras napoleônicas e chegada da corte portuguesa ao Brasil")
        ]),
        m("5. Capitalismo industrial", [
          t("hist-revolucao-industrial", "Revolução Industrial"),
          t("hist-liberalismo-socialismo", "Ideias liberais e socialistas na Europa"),
          t("hist-operariado", "Movimento operário europeu"),
          t("hist-imperialismo", "Imperialismo e neocolonialismo")
        ]),
        m("6. Estado brasileiro", [
          t("hist-primeiro-reinado", "Primeiro Império"),
          t("hist-regencias", "Período Regencial"),
          t("hist-segundo-reinado", "Segundo Império"),
          t("hist-paraguai", "Guerra do Paraguai"),
          t("hist-escravidao-imigracao", "Crise da escravidão e imigração"),
          t("hist-republica", "Projetos de República e transição da Monarquia à República"),
          t("hist-movimentos-populares", "Trabalhadores, camponeses e manifestações populares")
        ]),
        m("7. Crise do capitalismo liberal", [
          t("hist-primeira-guerra", "Primeira Guerra Mundial"),
          t("hist-revolucao-russa", "Revolução Russa"),
          t("hist-crise-1929", "Crise do capitalismo mundial e repercussões na América Latina"),
          t("hist-totalitarismos", "Regimes totalitários"),
          t("hist-oligarquias", "Crise das oligarquias agrárias no Brasil"),
          t("hist-vargas", "Era Vargas"),
          t("hist-segunda-guerra", "Segunda Guerra Mundial e América Latina")
        ]),
        m("8. Guerra Fria ao mundo contemporâneo", [
          t("hist-guerra-fria", "Guerra Fria: conceito e contextualização"),
          t("hist-coreia-vietna", "Guerras da Coreia e do Vietnã"),
          t("hist-descolonizacao", "Descolonização e anticolonialismo na África e na Ásia"),
          t("hist-pan-africanismo", "Pan-africanismo, neocolonialismo e soberania nacional"),
          t("hist-oriente-medio", "Oriente Médio, Palestina, Israel e nacionalismo árabe"),
          t("hist-ditaduras", "Ditaduras civil-militares na América Latina e resistências"),
          t("hist-contracultura", "Contracultura, direitos humanos e revoltas de 1968"),
          t("hist-mundo-multipolar", "Nova ordem multipolar e União Europeia"),
          t("hist-socialismo-real", "Socialismo real, Perestroika e Glasnost"),
          t("hist-china", "Revolução Chinesa e China contemporânea"),
          t("hist-globalizacao", "Globalização e antiglobalização"),
          t("hist-secularizacao", "Secularização, religiosidade e fundamentalismo"),
          t("hist-africa-uniao", "Soberania africana, conflitos étnico-raciais e União Africana"),
          t("hist-japao", "Capitalismo no Japão"),
          t("hist-blocos-america", "NAFTA, ALCA, Mercosul e integração continental"),
          t("hist-brasil-estado-capital", "Relações entre Estado, capital e sociedade civil no Brasil urbano-industrial"),
          t("hist-sociedade-informacao", "Informação e sociedade do conhecimento"),
          t("hist-questao-ambiental", "Questão ambiental e movimentos sociais")
        ])
      ]
    },
    {
      id: "geografia", name: "Geografia", area: "Ciências Humanas", icon: "G",
      description: "Organização do espaço geográfico, relações sociedade-natureza e geopolítica.",
      modules: [
        m("1. Geografia e organização espacial", [
          t("geo-cartografia", "Cartografia: escalas, projeções e coordenadas geográficas"),
          t("geo-planeta-terra", "Planeta Terra: estrutura, movimentos e consequências geográficas"),
          t("geo-subsistemas", "Grandes subsistemas terrestres e suas interações"),
          t("geo-espaco", "Espaço geográfico como produto de processos naturais e sociais"),
          t("geo-estrutura-relevo", "Estrutura geológica e relevo terrestre"),
          t("geo-atmosfera-clima", "Dinâmica atmosférica e climas"),
          t("geo-solos-vegetacao", "Solos e vegetação"),
          t("geo-hidrografia", "Hidrografia e uso dos recursos naturais"),
          t("geo-questao-ambiental", "Questões ambientais contemporâneas")
        ]),
        m("2. Organização do espaço mundial", [
          t("geo-populacao-mundial", "Dinâmica populacional mundial, migrações e emprego"),
          t("geo-agricultura-mundial", "Espaço agrário, biotecnologia e agricultura orgânica"),
          t("geo-politicas-agricolas", "Políticas agrícolas e mercado mundial"),
          t("geo-urbanizacao-mundial", "Urbanização, metropolização, redes e problemas urbanos"),
          t("geo-industrializacao-mundial", "Industrialização, concentração industrial e revolução técnico-científica"),
          t("geo-energia-mundial", "Fontes e políticas de energia e impactos ambientais"),
          t("geo-transportes-mundial", "Transportes e comunicações"),
          t("geo-comercio-servicos", "Comércio, serviços e intercâmbios internacionais"),
          t("geo-geopolitica", "Geopolítica, conflitos e globalização"),
          t("geo-divisao-trabalho", "Relações Norte-Sul e divisão internacional do trabalho")
        ]),
        m("3. Organização do espaço brasileiro", [
          t("geo-populacao-brasil", "População brasileira, migrações e emprego"),
          t("geo-espaco-agrario-brasil", "Espaço agrário, estrutura fundiária e movimentos sociais"),
          t("geo-urbano-brasil", "Urbanização brasileira e relações campo-cidade"),
          t("geo-industria-brasil", "Industrialização e distribuição territorial da indústria"),
          t("geo-energia-brasil", "Política energética nacional e impactos ambientais"),
          t("geo-transportes-brasil", "Transportes e comunicações no território brasileiro"),
          t("geo-comercio-brasil", "Comércio e serviços nacionais e regionais"),
          t("geo-regioes-brasil", "Regiões brasileiras e disparidades socioeconômicas"),
          t("geo-nordeste", "Nordeste: povoamento, colonização e uso da terra"),
          t("geo-bahia", "Bahia no Nordeste: unidades geoambientais e características socioeconômicas"),
          t("geo-impactos-brasil", "Impactos ambientais das atividades econômicas no Brasil")
        ])
      ]
    },
    {
      id: "matematica", name: "Matemática", area: "Matemática", icon: "∑",
      description: "Raciocínio lógico, números, álgebra, geometria, finanças e estatística.",
      modules: [
        m("1. Lógica matemática", [
          t("mat-proposicoes", "Proposições"),
          t("mat-operacoes-logicas", "Operações e propriedades lógicas"),
          t("mat-sentencas-abertas", "Sentenças abertas")
        ]),
        m("2. Números", [
          t("mat-conjuntos-numericos", "Naturais, inteiros, racionais, irracionais, reais e complexos"),
          t("mat-operacoes", "Operações, propriedades e aplicações numéricas"),
          t("mat-sequencias", "Sequências numéricas"),
          t("mat-pa-pg", "Progressões aritméticas e geométricas"),
          t("mat-combinatoria", "Arranjos, permutações e combinações simples"),
          t("mat-bin-newton", "Binômio de Newton"),
          t("mat-probabilidade", "Probabilidade em espaços amostrais finitos")
        ]),
        m("3. Álgebra", [
          t("mat-polinomios", "Polinômios: operações e propriedades"),
          t("mat-equacoes-polinomiais", "Equações polinomiais"),
          t("mat-funcoes", "Funções: conceitos gerais"),
          t("mat-funcao-primeiro", "Função do primeiro grau"),
          t("mat-funcao-segundo", "Função do segundo grau"),
          t("mat-funcao-modular", "Função modular"),
          t("mat-funcao-exponencial", "Função exponencial"),
          t("mat-funcao-logaritmica", "Função logarítmica"),
          t("mat-graficos-equacoes", "Gráficos, equações e inequações"),
          t("mat-sistemas", "Sistemas lineares, matrizes e determinantes")
        ]),
        m("4. Geometria e medidas", [
          t("mat-geometria-plana", "Geometria plana: figuras, congruência, semelhança, perímetro e área"),
          t("mat-geometria-espacial", "Geometria espacial: retas, planos, áreas e volumes"),
          t("mat-solidos", "Prisma, pirâmide, cilindro, cone e esfera"),
          t("mat-analitica", "Geometria analítica: retas, circunferência e distâncias"),
          t("mat-trigonometria", "Razões e funções trigonométricas"),
          t("mat-triangulos", "Equações trigonométricas e resolução de triângulos")
        ]),
        m("5. Proporcionalidade e finanças", [
          t("mat-porcentagem", "Porcentagem"),
          t("mat-acrescimos-descontos", "Acréscimos e descontos"),
          t("mat-juros-simples", "Capitalização simples"),
          t("mat-juros-compostos", "Capitalização composta")
        ]),
        m("6. Tratamento da informação", [
          t("mat-estatistica", "Estatística descritiva: tabelas e medidas"),
          t("mat-tendencia-central", "Média, mediana e moda"),
          t("mat-dispersao", "Medidas de dispersão"),
          t("mat-graficos", "Gráficos estatísticos usuais")
        ])
      ]
    },
    {
      id: "fisica", name: "Física", area: "Ciências da Natureza", icon: "Φ",
      description: "Grandezas, mecânica, termodinâmica, ondas, óptica, eletricidade e radioatividade.",
      modules: [
        m("1. Grandezas físicas", [
          t("fis-notacao", "Notação científica"),
          t("fis-escalares-vetores", "Grandezas escalares e vetoriais"),
          t("fis-operacoes-vetores", "Operações com vetores"),
          t("fis-si", "Sistema Internacional, unidades, análise dimensional e prefixos"),
          t("fis-graficos", "Representação, interpretação e extrapolação de gráficos"),
          t("fis-proporcionalidade", "Grandezas diretamente e inversamente proporcionais")
        ]),
        m("2. Mecânica", [
          t("fis-referencial", "Referencial, deslocamento, espaço percorrido e trajetória"),
          t("fis-velocidade", "Velocidade média e instantânea"),
          t("fis-mru-mruv", "Movimento retilíneo uniforme e variado"),
          t("fis-lancamentos", "Queda livre e lançamentos vertical, horizontal e oblíquo"),
          t("fis-graficos-movimento", "Gráficos de deslocamento, velocidade e aceleração"),
          t("fis-circular", "Movimento circular e aceleração centrípeta"),
          t("fis-newton", "Leis de Newton e referenciais"),
          t("fis-forcas", "Composição de forças, equilíbrio e atrito"),
          t("fis-hooke", "Lei de Hooke, impulso e quantidade de movimento"),
          t("fis-gravitacao", "Conservação da quantidade de movimento e gravitação"),
          t("fis-trabalho-energia", "Trabalho, energia cinética, potencial e conservação"),
          t("fis-fluidos", "Densidade, pressão, Pascal, Arquimedes e empuxo")
        ]),
        m("3. Termodinâmica", [
          t("fis-temperatura", "Lei Zero, temperatura e escalas termométricas"),
          t("fis-dilatacao", "Dilatação térmica"),
          t("fis-calorimetria", "Capacidade térmica, calor específico e calor latente"),
          t("fis-transferencia", "Condução, convecção e radiação"),
          t("fis-maquinas", "Gases, energia interna, máquinas térmicas e Carnot")
        ]),
        m("4. Oscilações, ondas e óptica", [
          t("fis-mhs", "Movimento Harmônico Simples"),
          t("fis-ondas", "Amplitude, período, frequência, comprimento e velocidade de onda"),
          t("fis-fenomenos-ondas", "Reflexão, refração, interferência e difração"),
          t("fis-som", "Ondas sonoras e mecânicas"),
          t("fis-optica", "Raios de luz, reflexão, refração e índice de refração"),
          t("fis-espelhos-lentes", "Prismas, espelhos e lentes delgadas")
        ]),
        m("5. Eletromagnetismo", [
          t("fis-carga", "Carga elétrica, conservação e eletrização"),
          t("fis-coulomb", "Lei de Coulomb, campo e potencial elétrico"),
          t("fis-capacitores", "Superfícies equipotenciais e capacitores"),
          t("fis-corrente", "Diferença de potencial, corrente, resistência e Lei de Ohm"),
          t("fis-circuitos", "Resistores, geradores, receptores e circuitos"),
          t("fis-magnetismo", "Campo magnético, força magnética e indução"),
          t("fis-espectro", "Espectro eletromagnético e natureza dual da luz")
        ]),
        m("6. Teoria da Relatividade (título do edital; subitens sobre fenômenos nucleares)", [
          t("fis-radioatividade", "Radioatividade"),
          t("fis-decaimento", "Decaimento radiativo"),
          t("fis-meia-vida", "Meia-vida"),
          t("fis-fusao-fissao", "Fusão e fissão nuclear")
        ])
      ]
    },
    {
      id: "quimica", name: "Química", area: "Ciências da Natureza", icon: "Q",
      description: "Estrutura e propriedades da matéria, transformações, reações e processos industriais.",
      modules: [
        m("I. Propriedades e estrutura da matéria", [
          t("qui-materia-energia", "Matéria, energia e propriedades da matéria"),
          t("qui-transformacoes", "Transformações físicas e químicas"),
          t("qui-substancias", "Substâncias simples, compostas e alotropia"),
          t("qui-misturas", "Substâncias puras e misturas"),
          t("qui-separacao", "Filtração, destilação, decantação, floculação e adsorção"),
          t("qui-atomo", "Partículas subatômicas, elementos e modelos atômicos"),
          t("qui-numero-isotopia", "Número atômico, número de massa e isotopia"),
          t("qui-distribuicao", "Distribuição eletrônica em níveis e subníveis"),
          t("qui-tabela", "Tabela periódica e propriedades periódicas"),
          t("qui-ligacoes", "Ligações iônica, covalente e metálica; teoria de Lewis"),
          t("qui-forcas", "Interações intermoleculares e ligações de hidrogênio"),
          t("qui-polaridade", "Eletronegatividade, polaridade e geometria molecular"),
          t("qui-funcoes-inorganicas", "Ácidos, bases, óxidos e sais"),
          t("qui-funcoes-organicas", "Hidrocarbonetos e funções orgânicas")
        ]),
        m("II. Transformações da matéria", [
          t("qui-estados", "Estados físicos, teoria cinética e gás ideal"),
          t("qui-solucoes", "Soluções e concentração: título, g/L, mol/L e ppm"),
          t("qui-diluicao", "Misturas, diluição, solubilidade e propriedades coligativas"),
          t("qui-equacoes", "Linguagem e equações químicas"),
          t("qui-classificacao-reacoes", "Classificação das reações químicas"),
          t("qui-cinetica", "Cinética e velocidade das reações"),
          t("qui-equilibrio", "Equilíbrio químico e princípio de Le Chatelier"),
          t("qui-ph", "Equilíbrio ácido-base: pH e pOH"),
          t("qui-eletroquimica", "Pilhas, eletrólise e potenciais de redução"),
          t("qui-balanceamento", "Leis ponderais e balanceamento"),
          t("qui-mol", "Quantidade de matéria, massa molar e volume molar"),
          t("qui-termoquimica", "Termoquímica, entalpia e Lei de Hess"),
          t("qui-radioatividade", "Emissões radioativas, fissão e fusão nuclear")
        ]),
        m("III. Tópicos importantes da Química Orgânica e Inorgânica", [
          t("qui-glicidios", "Glicídios"),
          t("qui-proteinas", "Aminoácidos e proteínas"),
          t("qui-lipidios", "Lipídios"),
          t("qui-petroleo-biogas", "Petróleo, biogás e carvão mineral"),
          t("qui-polimeros", "Polímeros naturais e sintéticos"),
          t("qui-processos-industriais", "Produção de amônia, ácido nítrico e ácido sulfúrico"),
          t("qui-metalurgia", "Metalurgia e aspectos socioambientais")
        ])
      ]
    },
    {
      id: "biologia", name: "Biologia", area: "Ciências da Natureza", icon: "B",
      description: "Células, energia, reprodução, hereditariedade, evolução, ecologia e saúde.",
      modules: [
        m("1. Organização da célula", [
          t("bio-composicao-celula", "Composição elementar e imediata da célula"),
          t("bio-procariota-eucariota", "Células procarióticas e eucarióticas"),
          t("bio-dinamica-celular", "Organização e dinâmica celular"),
          t("bio-acelulares", "Sistemas biológicos acelulares")
        ]),
        m("2. Obtenção de energia", [
          t("bio-evolucao-energia", "Evolução dos mecanismos de obtenção de energia"),
          t("bio-fermentacao", "Fermentação"),
          t("bio-fotossintese", "Fotossíntese anaeróbica e aeróbica"),
          t("bio-respiracao", "Respiração celular")
        ]),
        m("3. Continuidade da célula eucariótica", [
          t("bio-ciclo-celular", "Ciclo celular e interfase"),
          t("bio-mitose", "Mitose e sua significação biológica"),
          t("bio-dna", "Replicação, transcrição e tradução do DNA"),
          t("bio-cromossomos", "Cromossomos e organização do material genético")
        ]),
        m("4. Estruturação da vida", [
          t("bio-unicelulares", "Organismos unicelulares e pluricelulares"),
          t("bio-classificacao", "Categorias sistemáticas e nomenclatura binomial"),
          t("bio-dominios-reinos", "Três domínios e cinco reinos"),
          t("bio-monera", "Reino Monera"),
          t("bio-protista", "Reino Protista"),
          t("bio-fungi", "Reino Fungi"),
          t("bio-vegetal", "Reino Vegetal"),
          t("bio-animal", "Reino Animal")
        ]),
        m("5. Continuidade dos organismos", [
          t("bio-reproducao-assexuada", "Reprodução assexuada"),
          t("bio-reproducao-sexuada", "Reprodução sexuada e variabilidade"),
          t("bio-meiose", "Meiose e fecundação"),
          t("bio-reproducao-plantas-animais", "Estratégias reprodutivas em plantas e animais"),
          t("bio-reproducao-humana", "Reprodução humana e controle da natalidade")
        ]),
        m("6. Hereditariedade e variabilidade", [
          t("bio-hereditariedade", "Mecanismos básicos da hereditariedade"),
          t("bio-mendel", "Princípios mendelianos da herança"),
          t("bio-pos-mendeliana", "Genética pós-mendeliana"),
          t("bio-fenotipo", "Interação entre genótipo e ambiente"),
          t("bio-darwin", "Darwin e a origem das espécies"),
          t("bio-evolucao-genetica", "Mutação e recombinação gênica"),
          t("bio-especiacao", "Ambiente e especiação")
        ]),
        m("7. Relações entre os seres vivos", [
          t("bio-autotrofos-heterotrofos", "Autótrofos e heterótrofos"),
          t("bio-biosfera", "Populações, comunidades e ecossistemas"),
          t("bio-fluxo-energia", "Produtores e fluxo de energia nas cadeias alimentares"),
          t("bio-ciclos", "Ciclos biogeoquímicos"),
          t("bio-relacoes-ecologicas", "Relações intraespecíficas e interespecíficas")
        ]),
        m("8. Ações humanas e biosfera", [
          t("bio-poluicao", "Poluição e redução da biodiversidade"),
          t("bio-biotecnologia", "Biotecnologia e organismos transgênicos"),
          t("bio-etica", "Ética: embriões, terapia gênica, patentes e biopirataria"),
          t("bio-animais-pesquisa", "Utilização de animais em experimentos e eventos")
        ]),
        m("9. Saúde e compreensão da vida", [
          t("bio-epidemias", "Epidemias e endemias no Brasil")
        ]),
        m("10. Surgimento da vida", [
          t("bio-origem-vida", "Evolução abiótica e estabelecimento do progenoto"),
          t("bio-biopolimeros", "Evolução dos biopolímeros"),
          t("bio-compartimentacao", "Evolução da compartimentação"),
          t("bio-mecanismos-geneticos", "Evolução dos mecanismos genéticos básicos")
        ])
      ]
    }
  ];

  const books = [
    ["Torto Arado", "Itamar Vieira Júnior"],
    ["Olhos D’água", "Conceição Evaristo"],
    ["Cadernos Negros (volume 32)", "Esmeralda Ribeiro e Márcio Barbosa (organizadores)"],
    ["A Casa do Mistério ou A Casa do Renascimento", "Gildeci de Oliveira Leite"],
    ["Niketche: uma história de poligamia", "Paulina Chiziane"],
    ["Capitães da Areia", "Jorge Amado"],
    ["Contos Indígenas Brasileiros", "Daniel Munduruku"],
    ["Laboratório de Incertezas", "Wesley Correia"],
    ["Dia Bonito pra Chover", "Lívia Natalia"],
    ["Orixás em Cordel", "Bule Bule"]
  ].map((book, index) => ({ id: "obra-" + (index + 1), title: book[0], author: book[1] }));

  const lessons = {
    "port-text-tipologias": {
      title: "Tipos de texto: como reconhecer cada um",
      time: "20–30 min",
      intro: "Um texto pode contar uma história, descrever algo, defender uma opinião ou orientar uma ação. Reconhecer a intenção ajuda a interpretar a questão.",
      simple: "Imagine quatro situações: alguém conta o que aconteceu ontem; outra pessoa descreve uma praia; alguém defende que a praça precisa de árvores; e uma receita ensina como preparar um bolo. Cada texto tem uma intenção diferente.",
      explanation: [
        ["Descrição", "Apresenta características de pessoas, lugares, objetos ou situações. Costuma responder: como é?"],
        ["Narração", "Apresenta acontecimentos em uma sequência, com personagens, tempo e espaço. Costuma responder: o que aconteceu?"],
        ["Argumentação", "Defende uma ideia usando razões, dados, exemplos ou comparações. Costuma responder: por que essa opinião faz sentido?"],
        ["Injunção", "Orienta, ordena ou instrui o leitor a fazer algo. Aparece em receitas, manuais, regras e instruções."]
      ],
      examples: [
        ["Descrição", "A sala era pequena, iluminada e tinha duas janelas.", "O trecho apresenta características do espaço; por isso, predomina a descrição."],
        ["Narração", "Marina saiu cedo, perdeu o ônibus e chegou atrasada à aula.", "Há personagem e acontecimentos em sequência; é narração."],
        ["Argumentação", "A escola deve ampliar a biblioteca, pois a leitura melhora o vocabulário e a interpretação.", "O texto apresenta uma opinião e uma justificativa; é argumentação."],
        ["Injunção", "Misture os ingredientes e leve ao forno por 30 minutos.", "O leitor recebe instruções; é injunção."],
        ["Texto misto", "Uma reportagem pode narrar um fato e, ao mesmo tempo, apresentar argumentos e dados.", "Um texto real pode combinar tipologias. A questão costuma perguntar qual predomina."]
      ],
      mistakes: ["Achar que cada texto possui apenas uma tipologia. Muitas vezes há mistura.", "Confundir assunto com intenção: falar sobre meio ambiente não significa, por si só, argumentar.", "Classificar pelo título sem ler o trecho."],
      summary: ["Descrição = características.", "Narração = acontecimentos.", "Argumentação = opinião defendida por razões.", "Injunção = instruções ou comandos."],
      flashcards: [["Qual pergunta ajuda a reconhecer descrição?", "Como é?"], ["O que caracteriza narração?", "A sequência de acontecimentos."], ["O que é argumentar?", "Defender uma ideia com justificativas."], ["Onde a injunção aparece?", "Em receitas, manuais, regras e instruções."]],
      questions: [
        { q: "“A rua era estreita, silenciosa e cercada por casas antigas.” Qual tipologia predomina?", options: ["Narração", "Descrição", "Injunção", "Argumentação"], correct: 1, why: "O trecho apresenta características da rua, sem narrar uma sequência de acontecimentos." },
        { q: "“Desligue o aparelho antes de limpar.” A intenção principal é:", options: ["Contar um fato", "Descrever um objeto", "Dar uma instrução", "Defender uma opinião"], correct: 2, why: "O verbo no imperativo orienta uma ação; trata-se de injunção." },
        { q: "Qual trecho apresenta argumentação?", options: ["O céu estava escuro.", "Pedro abriu a porta.", "A praça precisa de iluminação porque isso aumenta a segurança.", "Coloque a tampa no recipiente."], correct: 2, why: "Há uma tese — a praça precisa de iluminação — acompanhada de justificativa." },
        { q: "Uma notícia que relata o que aconteceu em uma cidade apresenta, principalmente, qual tipologia?", options: ["Narração", "Injunção", "Descrição", "Poética"], correct: 0, why: "O relato de acontecimentos organizados no tempo é narrativo, embora possa incluir outras tipologias." },
        { q: "Por que um texto pode apresentar mais de uma tipologia?", options: ["Porque todo texto é uma lista.", "Porque diferentes partes podem cumprir funções diferentes.", "Porque tipologia depende apenas do tamanho.", "Porque descrição e narração são sinônimos."], correct: 1, why: "Um texto pode combinar relato, descrição, argumentos e instruções. Identifique a função predominante no trecho." }
      ]
    },
    "hist-antiguidade": {
      title: "Sociedades da Antiguidade Oriental e Ocidental",
      time: "30–40 min",
      intro: "A Antiguidade ajuda a entender como surgiram formas de governo, leis, cidades, comércio, religião e organização social que influenciaram outras épocas.",
      simple: "Pense em uma cidade antiga como uma comunidade que precisava produzir comida, organizar a água, proteger o território, trocar produtos e decidir quem mandava. Essas necessidades ajudaram a formar governos, leis e hierarquias.",
      explanation: [
        ["Antiguidade Oriental", "Estude sociedades como Egito e Mesopotâmia. Em diferentes períodos, rios, agricultura, poder político e religião tiveram papel importante na organização social."],
        ["Antiguidade Ocidental", "Grécia e Roma são referências centrais. A experiência grega inclui cidades-Estado e debates políticos; Roma construiu uma extensa estrutura territorial e jurídica."],
        ["Poder", "O poder pode aparecer no controle da terra, da água, dos tributos, dos exércitos, das leis e das crenças."],
        ["Economia e cultura", "Agricultura, artesanato, comércio, escravidão, crenças e produção cultural variavam entre povos e épocas. Evite tratar a Antiguidade como uma única sociedade."]
      ],
      examples: [
        ["Rios e agricultura", "Uma comunidade organiza canais para levar água às plantações.", "O controle da água pode exigir coordenação coletiva e favorecer o surgimento de autoridades e regras."],
        ["Poder político", "Um governante determina tributos e mobiliza trabalhadores para obras públicas.", "Isso mostra como autoridade, arrecadação e trabalho podem estruturar um Estado."],
        ["Cidade-Estado", "Uma cidade possui governo, leis e território próprios.", "Esse exemplo ajuda a entender a pólis grega, embora cada pólis tivesse organização particular."],
        ["Cidadania", "Em uma sociedade antiga, somente parte dos habitantes participa das decisões políticas.", "Cidadania era restrita e não correspondia à ideia contemporânea de direitos universais."],
        ["Roma", "Uma cidade amplia seu domínio sobre territórios vizinhos.", "A expansão territorial romana envolveu guerra, alianças, administração e integração desigual de povos."]
      ],
      mistakes: ["Misturar Egito, Mesopotâmia, Grécia e Roma como se tivessem a mesma organização.", "Projetar a democracia atual diretamente sobre Atenas antiga.", "Esquecer que a escravidão e as desigualdades faziam parte de diversas sociedades antigas."],
      summary: ["Antiguidade Oriental: observe rios, agricultura, poder e religião.", "Grécia: estude pólis, cidadania e diversidade política.", "Roma: estude expansão, instituições, direito e administração.", "Compare sociedades e contextos; não generalize."],
      flashcards: [["O que é uma pólis?", "Uma cidade-Estado grega, com instituições e organização próprias."], ["A cidadania ateniense era universal?", "Não. Era restrita a determinados grupos."], ["Por que rios eram importantes em sociedades antigas?", "Ajudavam na agricultura, no transporte e na organização econômica."], ["O que marcou a expansão romana?", "Conquistas, alianças e administração de vastos territórios."]],
      questions: [
        { q: "Qual elemento foi importante para a organização de várias sociedades da Antiguidade Oriental?", options: ["A industrialização mecanizada", "A agricultura em áreas fluviais", "A internet", "O trabalho assalariado industrial"], correct: 1, why: "Rios como Nilo, Tigre e Eufrates tiveram importância para agricultura, transporte e organização de comunidades." },
        { q: "A pólis grega pode ser entendida como:", options: ["Uma cidade-Estado", "Um império industrial", "Uma colônia medieval", "Uma organização feudal"], correct: 0, why: "A pólis era uma comunidade política organizada em torno de uma cidade e seu território." },
        { q: "A democracia ateniense antiga era:", options: ["Universal e igualitária", "Restrita a determinados cidadãos", "Idêntica à democracia atual", "Baseada no voto de todos os habitantes"], correct: 1, why: "Mulheres, escravizados e estrangeiros não participavam da cidadania política ateniense." },
        { q: "Qual comparação é historicamente mais adequada?", options: ["Todas as sociedades antigas eram iguais.", "Egito, Grécia e Roma tinham instituições e trajetórias próprias.", "Roma não possuía organização política.", "A Antiguidade não conheceu comércio."], correct: 1, why: "A análise histórica exige reconhecer diferenças entre períodos e sociedades." },
        { q: "O estudo das relações de poder na Antiguidade deve observar:", options: ["Somente os nomes dos governantes.", "Terra, tributos, leis, religião, guerra e trabalho.", "Apenas a arquitetura.", "Somente a localização geográfica."], correct: 1, why: "O edital propõe analisar relações de poder e relações socioculturais e econômicas." }
      ]
    },
    "geo-cartografia": {
      title: "Cartografia: escala, projeções e coordenadas",
      time: "30–40 min",
      intro: "Cartografia é a linguagem usada para representar a superfície terrestre em mapas. Ela ajuda a localizar lugares, comparar distâncias e interpretar fenômenos espaciais.",
      simple: "Um mapa é como um desenho reduzido de um lugar. Para caber uma cidade inteira em uma folha, precisamos reduzir as distâncias de forma organizada: é aí que entra a escala.",
      explanation: [
        ["Escala", "Relaciona uma distância medida no mapa com a distância correspondente no terreno. Na escala 1:100.000, 1 cm no mapa representa 100.000 cm no terreno, ou 1 km."],
        ["Coordenadas geográficas", "Latitude mede a posição ao norte ou ao sul do Equador. Longitude mede a posição a leste ou a oeste do meridiano de Greenwich."],
        ["Paralelos e meridianos", "Paralelos são linhas imaginárias associadas à latitude. Meridianos são linhas associadas à longitude."],
        ["Projeções cartográficas", "Transformam a superfície curva da Terra em uma representação plana. Toda projeção apresenta algum tipo de distorção: área, forma, distância ou direção."]
      ],
      examples: [
        ["Escala 1:100.000", "No mapa, duas cidades estão separadas por 3 cm.", "3 × 100.000 = 300.000 cm. Como 100.000 cm equivalem a 1 km, a distância real é 3 km."],
        ["Latitude", "Um ponto está a 12° S.", "Ele está ao sul da Linha do Equador. A latitude não informa, sozinha, o lado leste-oeste."],
        ["Longitude", "Um ponto está a 38° W.", "Ele está a oeste do meridiano de Greenwich."],
        ["Projeção", "Um mapa-múndi mantém áreas relativas, mas altera formas.", "Isso é possível porque representar uma esfera em um plano exige distorções."],
        ["Leitura de legenda", "Uma linha azul representa rios e uma área verde representa vegetação.", "A legenda traduz símbolos do mapa; sempre leia título, orientação, escala e fonte."]
      ],
      mistakes: ["Esquecer de converter centímetros para quilômetros.", "Trocar latitude (N/S) por longitude (L/O).", "Acreditar que existe uma projeção plana sem distorções."],
      summary: ["Escala: relação mapa-terreno.", "Latitude: norte ou sul do Equador.", "Longitude: leste ou oeste de Greenwich.", "Projeções: sempre envolvem distorções."],
      flashcards: [["O que significa escala 1:100.000?", "1 unidade no mapa representa 100.000 unidades no terreno."], ["Latitude é medida a partir de qual linha?", "Do Equador."], ["Longitude usa qual referência?", "O meridiano de Greenwich."], ["Toda projeção cartográfica distorce algo?", "Sim, em alguma medida."]],
      questions: [
        { q: "Em uma escala 1:100.000, 2 cm no mapa representam:", options: ["200 m", "2 km", "20 km", "200 km"], correct: 1, why: "2 × 100.000 = 200.000 cm = 2.000 m = 2 km." },
        { q: "A latitude indica a posição em relação:", options: ["Ao meridiano de Greenwich", "À Linha do Equador", "Ao Trópico de Capricórnio apenas", "Ao nível do mar"], correct: 1, why: "A latitude mede posições ao norte ou ao sul do Equador." },
        { q: "A longitude é indicada a leste ou oeste de:", options: ["Equador", "Trópico de Câncer", "Meridiano de Greenwich", "Círculo Polar Ártico"], correct: 2, why: "Greenwich é a referência convencional para a longitude." },
        { q: "Por que projeções cartográficas apresentam distorções?", options: ["Porque a Terra é plana.", "Porque é preciso representar uma superfície curva em um plano.", "Porque os mapas não usam escala.", "Porque as coordenadas mudam diariamente."], correct: 1, why: "A transformação de uma superfície curva em uma plana não preserva todas as propriedades ao mesmo tempo." },
        { q: "Qual conjunto ajuda a interpretar corretamente um mapa?", options: ["Título, legenda, escala e orientação", "Somente as cores", "Somente a data", "Apenas o nome do autor"], correct: 0, why: "Esses elementos informam o tema, os símbolos, as distâncias e a orientação da representação." }
      ]
    },
    "mat-porcentagem": {
      title: "Porcentagem: partes de 100",
      time: "25–35 min",
      intro: "Porcentagem é uma forma de comparar uma quantidade com 100. Ela aparece em descontos, juros, pesquisas, notas e estatísticas.",
      simple: "Imagine uma pizza dividida em 100 pedaços iguais. Se você pegar 25 pedaços, pegou 25 de cada 100: isso representa 25%.",
      explanation: [
        ["Símbolo e significado", "O símbolo % significa “por cento”, isto é, por cada 100. Assim, 25% = 25/100 = 0,25."],
        ["Como calcular", "Para encontrar x% de uma quantidade, transforme x% em número decimal ou fração e multiplique pela quantidade."],
        ["Acréscimo", "Para aumentar 100 em 10%, calcule 10% de 100 (10) e some ao valor inicial: 110."],
        ["Desconto", "Para reduzir 100 em 10%, calcule 10% de 100 (10) e subtraia: 90."],
        ["Variações sucessivas", "Um aumento de 10% seguido de outro aumento de 10% não equivale a um único aumento de 20%, pois a segunda taxa incide sobre o valor atualizado."]
      ],
      examples: [
        ["10% de 100", "10% = 0,10. Então 0,10 × 100 = 10.", "Dez por cento de 100 é 10."],
        ["25% de 80", "25% = 0,25. Então 0,25 × 80 = 20.", "Vinte e cinco por cento de 80 é 20."],
        ["Desconto", "Uma camisa custa R$ 80 e recebe 25% de desconto. O desconto é R$ 20.", "80 − 20 = R$ 60. O preço final é R$ 60."],
        ["Aumento", "Um produto de R$ 200 aumenta 15%. 0,15 × 200 = 30.", "200 + 30 = R$ 230."],
        ["Dois aumentos", "R$ 100 aumenta 10% e depois mais 10%. Primeiro: R$ 110. Depois: 10% de 110 = 11.", "O resultado é R$ 121, equivalente a aumento total de 21%."]
      ],
      mistakes: ["Somar porcentagens sucessivas sem observar a base de cálculo.", "Confundir 20% com R$ 20: o valor depende da quantidade inicial.", "Esquecer de subtrair o desconto ou somar o acréscimo."],
      summary: ["x% = x/100.", "Porcentagem de uma quantidade = taxa decimal × quantidade.", "Desconto: subtraia a parte calculada.", "Acréscimo: some a parte calculada."],
      flashcards: [["25% em forma decimal?", "0,25."], ["10% de 250?", "25."], ["Como calcular desconto?", "Calcular a porcentagem e subtrair do preço original."], ["Dois aumentos de 10% equivalem a 20%?", "Não. Em sequência, equivalem a 21%."]],
      questions: [
        { q: "Quanto é 20% de 200?", options: ["20", "30", "40", "50"], correct: 2, why: "20% = 0,20. Então 0,20 × 200 = 40." },
        { q: "Um produto custa R$ 80 e recebe desconto de 25%. Qual é o preço final?", options: ["R$ 20", "R$ 55", "R$ 60", "R$ 75"], correct: 2, why: "25% de 80 = 20. Preço final: 80 − 20 = R$ 60." },
        { q: "A forma decimal de 7% é:", options: ["7,0", "0,7", "0,07", "0,007"], correct: 2, why: "7% = 7/100 = 0,07." },
        { q: "Um valor de R$ 100 aumenta 10% e depois mais 10%. O resultado é:", options: ["R$ 110", "R$ 120", "R$ 121", "R$ 120,10"], correct: 2, why: "Primeiro vai a 110; depois 10% de 110 é 11. Total: 121." },
        { q: "Uma conta de R$ 150 recebe acréscimo de 10%. Qual é o novo valor?", options: ["R$ 155", "R$ 160", "R$ 165", "R$ 175"], correct: 2, why: "10% de 150 = 15. Logo, 150 + 15 = R$ 165." }
      ]
    },
    "fis-mru-mruv": {
      title: "MRU e MRUV: entendendo o movimento",
      time: "35–45 min",
      intro: "A Cinemática descreve como os corpos se movimentam. No MRU, a velocidade permanece constante. No MRUV, a aceleração é constante e a velocidade muda de maneira uniforme.",
      simple: "Pense em um carro andando em uma estrada reta. Se ele mantém 60 km/h, temos um exemplo de movimento uniforme. Se aumenta a velocidade regularmente, temos um exemplo de movimento uniformemente variado.",
      explanation: [
        ["Referencial e trajetória", "Movimento depende do referencial escolhido. Trajetória é o caminho descrito pelo corpo."],
        ["Velocidade média", "É a razão entre deslocamento e intervalo de tempo: v = Δs/Δt. Use unidades compatíveis."],
        ["MRU", "A velocidade é constante e a aceleração é zero. A posição pode ser calculada por s = s₀ + vt."],
        ["MRUV", "A aceleração é constante. As relações mais usadas são v = v₀ + at e s = s₀ + v₀t + at²/2."],
        ["Gráficos", "No gráfico posição × tempo, a inclinação representa velocidade. No gráfico velocidade × tempo, a inclinação representa aceleração."]
      ],
      examples: [
        ["Velocidade média", "Um ciclista percorre 120 m em 20 s.", "v = 120/20 = 6 m/s."],
        ["Posição no MRU", "Um móvel começa em 5 m e anda a 2 m/s durante 4 s.", "s = 5 + 2×4 = 13 m."],
        ["Velocidade no MRUV", "Um carro parte a 4 m/s e acelera a 3 m/s² por 2 s.", "v = 4 + 3×2 = 10 m/s."],
        ["Deslocamento com aceleração", "Um corpo parte do repouso e acelera a 2 m/s² durante 3 s.", "Δs = 0×3 + (2×3²)/2 = 9 m."],
        ["Interpretação", "Uma reta horizontal no gráfico velocidade × tempo indica velocidade constante.", "A aceleração é zero nesse intervalo."]
      ],
      mistakes: ["Misturar km/h com m/s sem conversão.", "Confundir distância percorrida com deslocamento.", "Usar fórmula de MRUV quando a aceleração não é constante."],
      summary: ["MRU: velocidade constante; s = s₀ + vt.", "MRUV: aceleração constante; v = v₀ + at.", "Velocidade média = deslocamento / tempo.", "Inclinação do gráfico depende dos eixos escolhidos."],
      flashcards: [["Qual a aceleração no MRU?", "Zero."], ["Fórmula da velocidade média?", "v = Δs/Δt."], ["Fórmula da velocidade no MRUV?", "v = v₀ + at."], ["O que representa a inclinação de posição × tempo?", "A velocidade."]],
      questions: [
        { q: "Um objeto percorre 100 m em 20 s. Sua velocidade média é:", options: ["2 m/s", "5 m/s", "20 m/s", "100 m/s"], correct: 1, why: "v = Δs/Δt = 100/20 = 5 m/s." },
        { q: "No MRU, a velocidade:", options: ["Aumenta sempre", "Diminui sempre", "É constante", "É necessariamente zero"], correct: 2, why: "O movimento retilíneo uniforme tem velocidade constante e aceleração nula." },
        { q: "Um móvel parte do repouso com aceleração 2 m/s². Após 4 s, sua velocidade é:", options: ["2 m/s", "4 m/s", "6 m/s", "8 m/s"], correct: 3, why: "v = 0 + 2×4 = 8 m/s." },
        { q: "No gráfico velocidade × tempo, a inclinação representa:", options: ["Massa", "Aceleração", "Posição inicial", "Força normal"], correct: 1, why: "A variação da velocidade dividida pela variação do tempo é a aceleração." },
        { q: "Qual cuidado é essencial em cálculos de movimento?", options: ["Ignorar unidades", "Somar metros com segundos", "Manter unidades compatíveis", "Usar sempre km/h"], correct: 2, why: "A coerência das unidades evita erros de cálculo e interpretação."}
      ]
    },
    "qui-atomo": {
      title: "Estrutura atômica: do que a matéria é feita?",
      time: "30–40 min",
      intro: "A matéria é formada por átomos. Conhecer prótons, nêutrons e elétrons ajuda a entender elementos químicos, íons, isótopos e a tabela periódica.",
      simple: "Imagine o átomo como uma estrutura muito pequena. No núcleo ficam prótons e nêutrons; ao redor dele existe a região onde os elétrons podem ser encontrados.",
      explanation: [
        ["Prótons", "Partículas de carga positiva que ficam no núcleo. A quantidade de prótons define o número atômico Z e identifica o elemento."],
        ["Nêutrons", "Partículas sem carga elétrica, também localizadas no núcleo."],
        ["Elétrons", "Partículas de carga negativa que ocupam regiões ao redor do núcleo."],
        ["Número atômico e número de massa", "Z = número de prótons. A = prótons + nêutrons. Portanto, nêutrons = A − Z."],
        ["Isótopos e íons", "Isótopos são átomos do mesmo elemento com diferentes números de nêutrons. Íons são espécies que perderam ou ganharam elétrons."]
      ],
      examples: [
        ["Número de nêutrons", "Um átomo tem A = 23 e Z = 11.", "Nêutrons = 23 − 11 = 12."],
        ["Identificação do elemento", "Um átomo possui 6 prótons.", "Seu número atômico é 6, portanto é carbono."],
        ["Átomo neutro", "Um átomo neutro tem 8 prótons.", "Ele possui 8 elétrons, pois as cargas positivas e negativas se equilibram."],
        ["Cátion", "Um átomo perde 2 elétrons.", "Fica com carga +2, pois passa a ter duas cargas positivas a mais do que negativas."],
        ["Isótopos", "Dois átomos possuem Z = 6, mas A = 12 e A = 14.", "São isótopos do carbono: têm o mesmo número de prótons e diferentes números de nêutrons."]
      ],
      mistakes: ["Confundir número de massa com número atômico.", "Achar que íons surgem por alteração no número de prótons em processos químicos comuns.", "Esquecer que um átomo neutro possui o mesmo número de prótons e elétrons."],
      summary: ["Z = prótons.", "A = prótons + nêutrons.", "Nêutrons = A − Z.", "Átomo neutro: prótons = elétrons.", "Íon: ganhou ou perdeu elétrons."],
      flashcards: [["O que define o elemento químico?", "O número de prótons (Z)."], ["Como calcular nêutrons?", "A − Z."], ["O que é isótopo?", "Átomo do mesmo elemento com diferente número de nêutrons."], ["O que é cátion?", "Íon com carga positiva, geralmente por perda de elétrons."]],
      questions: [
        { q: "Um átomo tem número de massa 23 e número atômico 11. Quantos nêutrons possui?", options: ["11", "12", "23", "34"], correct: 1, why: "Nêutrons = A − Z = 23 − 11 = 12." },
        { q: "O número atômico corresponde à quantidade de:", options: ["Nêutrons", "Prótons", "Prótons + nêutrons", "Camadas eletrônicas"], correct: 1, why: "O número atômico Z é definido pelo número de prótons." },
        { q: "Um átomo eletricamente neutro possui:", options: ["Mais prótons que elétrons", "Mais elétrons que prótons", "Igual número de prótons e elétrons", "Nenhum elétron"], correct: 2, why: "As cargas positivas dos prótons equilibram as cargas negativas dos elétrons." },
        { q: "Dois átomos do mesmo elemento com diferentes números de nêutrons são:", options: ["Isótopos", "Isóbaros obrigatoriamente", "Íons iguais", "Moléculas"], correct: 0, why: "Isótopos possuem o mesmo Z e diferentes números de massa." },
        { q: "Quando um átomo perde elétrons, tende a formar:", options: ["Ânion", "Cátion", "Nêutron", "Isótopo"], correct: 1, why: "A perda de cargas negativas deixa o íon com carga positiva."}
      ]
    },
    "bio-composicao-celula": {
      title: "A célula: unidade básica da vida",
      time: "30–40 min",
      intro: "A célula é a unidade estrutural e funcional dos seres vivos. Alguns organismos possuem uma única célula; outros são formados por muitas células especializadas.",
      simple: "Pense em uma casa construída com tijolos. Nos seres vivos, a célula é como uma unidade básica de construção. Em organismos pluricelulares, muitas células trabalham juntas.",
      explanation: [
        ["Membrana plasmática", "Delimita a célula e controla a entrada e a saída de substâncias. Possui permeabilidade seletiva."],
        ["Citoplasma", "Região interna onde ficam estruturas celulares e acontecem várias reações metabólicas."],
        ["Material genético", "Armazena instruções hereditárias. Nas células, o DNA participa do controle das atividades e da transmissão das características."],
        ["Organelas", "Estruturas com funções específicas. Mitocôndrias participam da respiração celular; ribossomos atuam na produção de proteínas."],
        ["Níveis de organização", "Células semelhantes podem formar tecidos; tecidos formam órgãos; órgãos trabalham em sistemas; sistemas compõem o organismo."]
      ],
      examples: [
        ["Entrada de nutrientes", "Uma célula precisa absorver substâncias do ambiente.", "A membrana plasmática controla a passagem de substâncias."],
        ["Produção de energia", "Uma célula muscular precisa de energia para funcionar.", "Mitocôndrias participam da respiração celular e da produção de ATP."],
        ["Produção de proteínas", "Uma célula precisa fabricar uma proteína.", "Os ribossomos realizam a síntese proteica a partir de informações do RNA."],
        ["Organismo unicelular", "Uma bactéria realiza suas funções vitais em uma única célula.", "Ela é unicelular; uma só célula executa as funções necessárias à vida."],
        ["Organismo pluricelular", "No corpo humano, células musculares e nervosas têm funções especializadas.", "A especialização celular permite divisão de trabalho entre tecidos e órgãos."]
      ],
      mistakes: ["Dizer que todas as células possuem núcleo: procariontes não possuem núcleo delimitado por membrana.", "Confundir membrana plasmática com parede celular.", "Afirmar que mitocôndrias produzem matéria do nada: elas participam da transformação de energia química."],
      summary: ["Membrana: controla trocas.", "Citoplasma: meio interno e reações.", "DNA: informação hereditária.", "Ribossomos: proteínas.", "Mitocôndrias: respiração celular."],
      flashcards: [["Qual função da membrana plasmática?", "Controlar a entrada e a saída de substâncias."], ["Onde ocorre a síntese de proteínas?", "Nos ribossomos."], ["Qual organela participa da respiração celular?", "A mitocôndria."], ["O que é organismo unicelular?", "Um ser vivo formado por uma única célula."]],
      questions: [
        { q: "Qual estrutura controla a entrada e saída de substâncias da célula?", options: ["Membrana plasmática", "Parede do núcleo", "Cromossomo", "Ribossomo"], correct: 0, why: "A membrana plasmática tem permeabilidade seletiva e regula as trocas com o meio." },
        { q: "A síntese de proteínas ocorre nos:", options: ["Lisossomos", "Ribossomos", "Centríolos", "Vacúolos"], correct: 1, why: "Ribossomos traduzem a informação do RNA mensageiro para formar proteínas." },
        { q: "Uma bactéria é, em geral, um organismo:", options: ["Pluricelular e eucariótico", "Unicelular e procariótico", "Acelular", "Formado por tecidos"], correct: 1, why: "Bactérias são organismos unicelulares procariontes, sem núcleo delimitado por membrana." },
        { q: "Qual organela está associada à respiração celular?", options: ["Mitocôndria", "Ribossomo", "Complexo de Golgi", "Parede celular"], correct: 0, why: "A mitocôndria participa de etapas importantes da respiração celular aeróbica." },
        { q: "Qual sequência representa níveis de organização biológica?", options: ["Órgão → célula → tecido", "Célula → tecido → órgão → sistema", "Sistema → célula → tecido", "Tecido → organismo → célula"], correct: 1, why: "Células podem formar tecidos, tecidos formam órgãos e órgãos trabalham em sistemas."}
      ]
    },
    "eng-textos-verbais": {
      title: "Reading: como interpretar textos em inglês",
      time: "25–35 min",
      intro: "A prova de língua estrangeira avalia compreensão, identificação de ideias centrais e inferência de sentidos no contexto. Você não precisa traduzir palavra por palavra para compreender o texto.",
      simple: "Imagine que você lê uma notícia em inglês sobre uma escola que plantou árvores. Mesmo sem conhecer todas as palavras, o título, as imagens e palavras conhecidas podem revelar o assunto principal.",
      explanation: [
        ["Skimming", "Leitura rápida para identificar o tema geral. Observe título, subtítulos, primeira frase e palavras repetidas."],
        ["Scanning", "Leitura em busca de uma informação específica, como data, nome, lugar ou número."],
        ["Context clues", "Use palavras ao redor, exemplos, contrastes e conectores para inferir o significado de termos desconhecidos."],
        ["Cognates and false cognates", "Cognatos ajudam quando têm forma e sentido semelhantes. Falsos cognatos parecem familiares, mas têm outro significado."],
        ["Main idea and details", "Separe a ideia central dos detalhes que sustentam, exemplificam ou restringem essa ideia."]
      ],
      examples: [
        ["Título", "“Students create a community garden”.", "Mesmo sem traduzir tudo, “students” e “garden” sugerem estudantes criando uma horta comunitária."],
        ["Scanning", "“The event takes place on May 12 at 9 a.m.”", "A pergunta pede a data: procure o mês e o número, sem traduzir todo o parágrafo."],
        ["Contraste", "“Although the city is small, it has a busy cultural life.”", "“Although” indica contraste: embora a cidade seja pequena, sua vida cultural é movimentada."],
        ["Cognato", "“Education is important for society.”", "“Education” e “society” são cognatos transparentes em português."],
        ["Falso cognato", "“Actually, the meeting starts at noon.”", "“Actually” significa “na verdade”, não “atualmente”."]
      ],
      mistakes: ["Traduzir cada palavra e perder o sentido global.", "Ignorar conectores como although, however, because e therefore.", "Confundir cognatos e falsos cognatos."],
      summary: ["Skimming: ideia geral.", "Scanning: informação específica.", "Context clues: pistas do contexto.", "Leia conectores e identifique a relação entre ideias."],
      flashcards: [["O que é skimming?", "Leitura rápida para captar o tema geral."], ["O que é scanning?", "Busca por informação específica."], ["Actually significa atualmente?", "Não. Geralmente significa na verdade."], ["Although expressa qual relação?", "Concessão ou contraste."]],
      questions: [
        { q: "In reading strategies, skimming is used to:", options: ["Translate every word", "Find one exact date", "Understand the general idea", "Identify verb conjugations only"], correct: 2, why: "Skimming is a quick reading strategy to understand the overall topic." },
        { q: "The word “actually” usually means:", options: ["Atualmente", "Na verdade", "Acontecer", "Atualização"], correct: 1, why: "Actually is a false cognate in many contexts; it means “na verdade”." },
        { q: "In “I stayed home because it was raining”, because indicates:", options: ["Contrast", "Cause", "Time", "Comparison"], correct: 1, why: "Because introduces the reason for staying home." },
        { q: "Scanning is most useful when the question asks for:", options: ["The general theme", "A specific name or date", "The author's biography", "A complete translation"], correct: 1, why: "Scanning searches rapidly for a specific detail." },
        { q: "In “Although it was late, they continued studying”, although expresses:", options: ["Contrast or concession", "Cause", "Addition", "Purpose"], correct: 0, why: "Although introduces a concessive contrast: apesar de estar tarde, continuaram estudando."}
      ]
    },
    "red-tese": {
      title: "Tese: a ideia que orienta sua redação",
      time: "25–35 min",
      intro: "A tese apresenta o ponto de vista que será defendido no texto. Ela responde, de forma clara, qual posição o autor assume diante do tema.",
      simple: "Se o tema pergunta sobre os desafios da preservação ambiental, a tese não deve apenas repetir o tema. Ela precisa dizer o que você defende sobre ele.",
      explanation: [
        ["Tema e tese", "Tema é o assunto proposto. Tese é a resposta argumentativa que o autor constrói sobre esse assunto."],
        ["Delimitação", "Uma tese precisa ser específica o suficiente para orientar os parágrafos, sem tentar discutir todos os problemas do mundo."],
        ["Argumentos", "Cada parágrafo de desenvolvimento deve sustentar uma parte da tese com explicações, exemplos ou dados confiáveis."],
        ["Coerência", "A conclusão precisa retomar o raciocínio construído. Não introduza uma posição oposta no último parágrafo."]
      ],
      examples: [
        ["Tema amplo", "“Meio ambiente”.", "É apenas um assunto. Ainda não apresenta uma posição."],
        ["Tese clara", "“A preservação das áreas verdes urbanas depende de planejamento público e participação comunitária.”", "A frase apresenta um ponto de vista e dois eixos possíveis de argumentação."],
        ["Argumento 1", "Planejamento público pode proteger áreas verdes e evitar ocupações inadequadas.", "O primeiro desenvolvimento pode explicar o papel das políticas e da fiscalização."],
        ["Argumento 2", "Participação comunitária ajuda a conservar espaços e cobrar ações.", "O segundo desenvolvimento apresenta o papel dos moradores e das organizações locais."],
        ["Conclusão coerente", "Retomar planejamento e participação como caminhos para preservar áreas verdes.", "A conclusão responde ao que foi defendido, sem mudar de assunto."]
      ],
      mistakes: ["Confundir tema com tese.", "Apresentar uma opinião vaga que não pode ser desenvolvida.", "Prometer discutir dois argumentos e não desenvolvê-los.", "Concluir com uma ideia que contradiz a tese."],
      summary: ["Tema = assunto.", "Tese = posição defendida.", "Argumentos = razões que sustentam a tese.", "Conclusão = fechamento coerente do raciocínio."],
      flashcards: [["Tema e tese são iguais?", "Não. Tema é o assunto; tese é o ponto de vista sobre ele."], ["Para que serve a tese?", "Para orientar a argumentação do texto."], ["O que sustenta a tese?", "Argumentos, explicações, exemplos e informações pertinentes."]],
      questions: [
        { q: "Qual frase apresenta uma tese?", options: ["A educação.", "A importância da escola.", "A ampliação de bibliotecas escolares é necessária para democratizar o acesso à leitura.", "Um livro sobre história."], correct: 2, why: "A frase apresenta um ponto de vista defendível e indica uma direção argumentativa." },
        { q: "O tema de uma redação é:", options: ["A posição do autor", "O assunto sobre o qual se escreve", "A conclusão obrigatória", "O título do texto"], correct: 1, why: "O tema delimita o assunto proposto; a tese é a posição construída sobre ele." },
        { q: "Uma boa tese deve:", options: ["Ser vaga e contraditória", "Apresentar um ponto de vista claro e desenvolvível", "Repetir apenas o enunciado", "Evitar qualquer argumento"], correct: 1, why: "A tese precisa orientar os argumentos e permitir progressão coerente." },
        { q: "Se a tese anuncia dois argumentos, o desenvolvimento deve:", options: ["Ignorá-los", "Apresentar e explicar esses eixos", "Mudar de tema", "Repetir a introdução sem acrescentar nada"], correct: 1, why: "Os parágrafos precisam demonstrar e desenvolver os argumentos anunciados." },
        { q: "A conclusão deve:", options: ["Contradizer a tese", "Introduzir um tema totalmente diferente", "Fechar o raciocínio de forma coerente", "Apagar os argumentos"], correct: 2, why: "A conclusão deve manter coerência com a tese e com a argumentação construída."}
      ]
    },

    "fis-referencial": {
      title: "Referencial, posição, trajetória, distância e deslocamento",
      time: "35–45 min",
      intro: "Este assunto é a base da Cinemática: antes de calcular velocidade ou aceleração, precisamos descrever onde um corpo está e como sua posição muda. Em questões de vestibular, a principal dificuldade costuma ser distinguir distância percorrida de deslocamento e perceber que repouso e movimento dependem do referencial adotado.",
      simple: "Imagine uma pessoa sentada dentro de um ônibus em movimento. Para quem está ao lado dela, dentro do ônibus, a pessoa está em repouso. Para alguém parado na calçada, ela está em movimento junto com o ônibus. As duas observações estão corretas porque foram feitas a partir de referenciais diferentes.",
      explanation: [
        ["1. O que é referencial?", "Referencial é o corpo, ponto ou sistema usado como referência para observar a posição e o movimento de outro corpo. Não existe descrição de movimento sem indicar em relação a quê ele está sendo observado. Uma pessoa sentada pode estar em repouso em relação ao banco, mas em movimento em relação à rua."],
        ["2. Repouso e movimento", "Um corpo está em repouso quando sua posição não muda ao longo do tempo em relação ao referencial escolhido. Está em movimento quando sua posição muda em relação a esse referencial. Portanto, repouso e movimento são conceitos relativos, não características absolutas do corpo."],
        ["3. Posição e trajetória", "A posição indica onde o corpo está em determinado instante, normalmente representada por uma coordenada (s). A trajetória é o caminho formado pelas posições sucessivas ocupadas durante o movimento. Um passageiro pode descrever uma trajetória reta em relação ao ônibus, enquanto um observador externo considera também o deslocamento do ônibus."],
        ["4. Distância percorrida", "É o comprimento total do caminho realizado. Para calculá-la, somamos todos os trechos percorridos, sem considerar se o corpo avançou ou voltou. Distância percorrida é uma grandeza escalar: possui valor, mas não direção."],
        ["5. Deslocamento escalar", "É a diferença entre a posição final e a posição inicial. Em uma trajetória orientada, usamos Δs = s_f − s_i. O sinal indica o sentido em relação ao eixo escolhido: positivo quando a posição final está no sentido positivo e negativo quando está no sentido oposto. O deslocamento depende apenas das posições inicial e final, não do caminho feito."],
        ["6. Distância não é deslocamento", "Se alguém anda 8 metros para a frente e depois retorna 3 metros, percorre 11 metros no total. Porém, termina 5 metros à frente do ponto de partida. Assim, a distância é 11 m e o deslocamento é +5 m. Se voltar exatamente ao ponto inicial, o deslocamento será zero, mesmo tendo percorrido uma distância diferente de zero."],
        ["7. Unidades e leitura de problemas", "Posição, distância e deslocamento podem ser expressos em metro (m), quilômetro (km) ou outras unidades de comprimento. Antes de calcular, confira se todas as medidas estão na mesma unidade e identifique o sentido positivo do eixo. Em mapas e trajetos, não confunda o comprimento das ruas percorridas com a diferença entre os pontos inicial e final."]
      ],
      examples: [
        ["Exemplo 1 — ônibus e passageiro", "Uma passageira está sentada em um ônibus que segue pela estrada. Ela está em repouso ou em movimento?", "Em relação ao banco e aos demais passageiros que permanecem sentados, sua posição não muda: está em repouso. Em relação a uma árvore na margem da estrada, sua posição muda: está em movimento. A resposta depende do referencial."],
        ["Exemplo 2 — ida e volta", "Uma pessoa parte da posição 2 km de uma estrada, caminha até 8 km e retorna até 5 km. Determine a distância percorrida e o deslocamento.", "Trecho de ida: 8 − 2 = 6 km. Trecho de volta: 8 − 5 = 3 km. Distância total = 6 + 3 = 9 km. Deslocamento = posição final − posição inicial = 5 − 2 = +3 km. Portanto, percorreu 9 km e terminou 3 km à frente do ponto de partida."],
        ["Exemplo 3 — retorno à origem", "Um atleta dá uma volta completa em uma pista de 400 m e termina exatamente onde começou. Qual é a distância e qual é o deslocamento?", "A distância percorrida é 400 m, pois esse foi o comprimento do caminho. O deslocamento é 0 m, pois posição final e inicial são iguais: Δs = s_f − s_i = 0."],
        ["Exemplo 4 — sentido negativo", "Um móvel parte de s_i = 12 m e termina em s_f = 4 m. Calcule seu deslocamento.", "Δs = s_f − s_i = 4 − 12 = −8 m. O sinal negativo indica que a posição final ficou 8 m no sentido negativo do eixo escolhido. O módulo do deslocamento é 8 m."],
        ["Exemplo 5 — ciclista", "Um ciclista parte da posição 10 m, vai até 50 m e retorna até 30 m. Qual foi a distância percorrida e o deslocamento?", "Na ida percorre 50 − 10 = 40 m. Na volta percorre 50 − 30 = 20 m. Distância total = 40 + 20 = 60 m. Deslocamento = 30 − 10 = +20 m."]
      ],
      formulas: [
        {name: "Deslocamento escalar", expression: "Δs = s_f − s_i", meaning: "Δs é o deslocamento; s_f é a posição final; s_i é a posição inicial.", derivation: "Subtraímos a posição inicial da posição final. O resultado pode ser positivo, negativo ou zero."},
        {name: "Distância em um percurso com trechos", expression: "d = d_1 + d_2 + ... + d_n", meaning: "d é a distância total; cada d_i representa o comprimento de um trecho.", derivation: "Somamos os comprimentos de todos os trechos, inclusive os percorridos no retorno. Não usamos sinais negativos para diminuir a distância."}
      ],
      summary: [
        "Referencial é a referência usada para observar o movimento.",
        "Repouso e movimento dependem do referencial.",
        "Posição indica onde o corpo está; trajetória é o caminho descrito.",
        "Distância percorrida soma todos os trechos do caminho.",
        "Deslocamento é posição final menos posição inicial: Δs = s_f − s_i.",
        "Se o corpo retorna ao ponto inicial, o deslocamento é zero, mas a distância pode ser diferente de zero."
      ],
      mistakes: [
        "Afirmar que uma pessoa sentada em um ônibus está sempre em repouso. É preciso indicar o referencial.",
        "Calcular deslocamento somando todos os trechos, inclusive a volta. Isso calcula a distância percorrida.",
        "Achar que deslocamento zero significa que o corpo não se moveu. Ele pode ter feito um percurso completo e retornado à origem.",
        "Ignorar o sinal do deslocamento. O sinal indica o sentido em relação ao eixo escolhido.",
        "Misturar quilômetros e metros na mesma conta sem converter as unidades."
      ],
      examApproach: "Em questões contextualizadas, marque primeiro o referencial. Depois identifique a posição inicial e a final. Se a pergunta pedir distância, some cada trecho do caminho; se pedir deslocamento, faça posição final menos posição inicial. Em mapas, desenhos de trajetos e situações de ida e volta, essa distinção costuma ser decisiva.",
      flashcards: [
        ["O que é referencial?", "É a referência em relação à qual observamos a posição e o movimento."],
        ["Repouso e movimento são absolutos?", "Não. Dependem do referencial adotado."],
        ["O que é trajetória?", "É o caminho formado pelas posições sucessivas ocupadas pelo corpo."],
        ["Como calcular deslocamento escalar?", "Δs = s_f − s_i."],
        ["Como calcular distância em uma ida e volta?", "Somando os comprimentos de todos os trechos, sem subtrair o retorno."],
        ["Um corpo pode ter distância percorrida positiva e deslocamento zero?", "Sim. Basta terminar na mesma posição em que começou."]
      ],
      questions: [
        {q: "Uma pessoa sentada em um ônibus em movimento está em repouso em relação a qual referencial?", options: ["Uma árvore na calçada", "Um poste da estrada", "O banco do próprio ônibus", "Uma casa à margem da rodovia", "O asfalto"], correct: 2, why: "Em relação ao banco, a posição da pessoa não muda. Em relação aos objetos externos, ela acompanha o movimento do ônibus.", whyOptions: ["A posição da pessoa muda em relação à árvore.", "A posição da pessoa muda em relação ao poste.", "Correto: pessoa e banco mantêm a mesma posição relativa.", "A pessoa se desloca em relação à casa.", "A pessoa se desloca em relação ao asfalto."]},
        {q: "Um móvel sai da posição 2 km, vai até 8 km e retorna até 5 km. A distância percorrida e o deslocamento são, respectivamente:", options: ["3 km e 9 km", "9 km e +3 km", "6 km e −3 km", "9 km e −3 km", "3 km e +6 km"], correct: 1, why: "A distância é (8−2)+(8−5)=6+3=9 km. O deslocamento é 5−2=+3 km.", whyOptions: ["Inverte os valores e não considera corretamente os trechos.", "Correto: soma dos trechos = 9 km; posição final menos inicial = +3 km.", "Considera apenas um trecho e erra o sinal.", "A distância está certa, mas o deslocamento tem sinal positivo.", "Não representa nem a distância total nem o deslocamento."]},
        {q: "Um atleta percorre uma volta completa em uma pista de 400 m e termina no ponto de partida. O deslocamento é:", options: ["400 m", "200 m", "800 m", "0 m", "−400 m"], correct: 3, why: "A posição final é igual à inicial. Logo, Δs = s_f − s_i = 0, embora a distância percorrida seja 400 m.", whyOptions: ["400 m é a distância percorrida, não o deslocamento.", "Não há informação que indique metade da pista como deslocamento.", "Não percorreu duas voltas.", "Correto: voltou à posição inicial.", "O deslocamento não é −400 m, pois terminou na origem."]},
        {q: "Um móvel passa de s_i = 12 m para s_f = 4 m. Seu deslocamento escalar é:", options: ["+16 m", "+8 m", "−8 m", "−16 m", "8 m, sem sinal"], correct: 2, why: "Δs = 4 − 12 = −8 m. O sinal negativo indica movimento no sentido negativo do eixo.", whyOptions: ["Soma as posições, o que não calcula deslocamento.", "O módulo é 8 m, mas o sinal está incorreto.", "Correto: 4−12=−8 m.", "O cálculo não corresponde à diferença entre as posições.", "O sinal é importante para indicar o sentido."]},
        {q: "Um ciclista parte de 10 m, chega a 50 m e retorna até 30 m. Qual alternativa apresenta corretamente distância e deslocamento?", options: ["60 m e +20 m", "20 m e +60 m", "40 m e −20 m", "60 m e −20 m", "20 m e +20 m"], correct: 0, why: "Percorre 40 m na ida e 20 m na volta: distância de 60 m. O deslocamento é 30−10=+20 m.", whyOptions: ["Correto: distância 40+20=60 m; deslocamento 30−10=+20 m.", "Inverte distância e deslocamento.", "Ignora o trecho de volta e erra o sinal.", "A distância está correta, mas o deslocamento é positivo.", "O deslocamento está correto, mas a distância não é 20 m."]}
      ]
    },
  };

  const resourceSites = [
    { name: "Khan Academy", detail: "Aulas e exercícios de matemática e ciências", url: "https://pt.khanacademy.org/" },
    { name: "Toda Matéria", detail: "Textos de revisão e exercícios por disciplina", url: "https://www.todamateria.com.br/" },
    { name: "Brasil Escola", detail: "Artigos e explicações do Ensino Médio", url: "https://brasilescola.uol.com.br/" },
    { name: "UNEB — Vestibular", detail: "Edital, comunicados e documentos oficiais", url: "https://www.vestibular.uneb.br/" },
    { name: "EDUCA Bahia", detail: "Conteúdos e materiais educacionais do estado", url: "https://escolas.educacao.ba.gov.br/" }
  ];

  window.UNEB_STUDY_DATA = {
    title: "UNEB PREPARA",
    exam: {
      name: "Vestibular UNEB 2027",
      firstDay: "13/12/2026",
      secondDay: "14/12/2026",
      first: [{name:"Língua Portuguesa e Literatura Brasileira",count:15},{name:"Língua Estrangeira",count:10},{name:"Ciências Humanas — História, Atualidades e Geografia",count:20},{name:"Redação",count:"texto"}],
      second: [{name:"Matemática",count:15},{name:"Ciências da Natureza — Física, Química e Biologia",count:25}],
      essayRubric: [{name:"Domínio da escrita formal em língua portuguesa",score:3},{name:"Entendimento do tema proposto",score:2.5},{name:"Seleção de informações, criatividade e organização dos argumentos",score:2.5},{name:"Capacidade de conclusão com propostas coerentes",score:2}],
      source: "Edital nº 082/2026 — Anexos II e III"
    },
    subjects, lessons, books, resourceSites,
    officialLinks: [
      { name:"Edital e documentos oficiais", url:"https://editais.uneb.br/edital_082_2026" },
      { name:"Portal do Vestibular UNEB", url:"https://www.vestibular.uneb.br/" }
    ]
  };
})();