(function () {
  "use strict";
  const D = window.UNEB_STUDY_DATA;

  const subjectGuides = {
    portugues: {
      lead: "Estudar Língua Portuguesa é compreender como as pessoas constroem sentidos em situações reais. A gramática ajuda a explicar escolhas de linguagem; ela não deve ser tratada como uma lista de regras sem contexto.",
      origin: "O português desenvolveu-se a partir do latim falado na Península Ibérica, em contato com línguas locais e, depois, com diferentes povos e territórios. A expansão marítima, a colonização, a escravidão, as migrações e a formação do Brasil produziram variedades e mudanças. A gramática escolar, por sua vez, foi sendo sistematizada por estudiosos e instituições ao longo do tempo; não foi criada de uma vez por uma única pessoa.",
      why: "Uma língua permite comunicar, registrar conhecimentos, organizar relações sociais, expressar identidades e disputar sentidos. O estudo da norma-padrão ajuda em situações formais, mas conhecer variação linguística evita confundir diferenças sociais e regionais com falta de inteligência ou incapacidade.",
      how: "A língua funciona por níveis que se articulam: sons e escrita, formação de palavras, organização sintática, relações de sentido e uso em contextos. Um pronome pode retomar uma ideia; um conectivo pode marcar oposição; a pontuação pode alterar a interpretação. Por isso, a análise deve partir do texto e voltar ao efeito de sentido.",
      core: [
        ["Texto e contexto", "Quem fala ou escreve? Para quem? Com qual objetivo? Em qual suporte e situação? As respostas ajudam a interpretar escolhas linguísticas."],
        ["Coesão e coerência", "Coesão liga partes do texto por pronomes, substituições, elipses e conectores. Coerência diz respeito à construção de um sentido consistente."],
        ["Morfologia", "Estuda a estrutura, a formação e a classificação das palavras. A classe gramatical depende do comportamento da palavra na frase."],
        ["Sintaxe", "Investiga como palavras e orações se organizam e quais relações estabelecem. A função sintática não é a mesma coisa que a classe gramatical."],
        ["Semântica e pragmática", "Semântica trata dos sentidos; pragmática considera como contexto, intenção e interação influenciam a interpretação."],
        ["Variação linguística", "Toda comunidade apresenta variações regionais, sociais, históricas e situacionais. Adequação depende do contexto de uso."]
      ],
      method: ["Leia o texto inteiro antes de olhar alternativas.", "Localize a palavra ou trecho citado no comando.", "Explique o efeito de sentido com suas próprias palavras.", "Só então use o conceito gramatical para justificar a interpretação.", "Em questões de norma-padrão, observe o contexto formal e a construção completa."],
      applications: ["Entender ironia em uma charge.", "Perceber como um pronome retoma um referente.", "Identificar a tese de um artigo.", "Reconhecer marcas de oralidade em uma fala literária.", "Reescrever uma frase sem mudar sua ideia central."],
      cautions: ["Norma-padrão não é sinônimo de toda a língua.", "Uma frase não deve ser classificada fora do contexto se o sentido depender do texto.", "Nem toda oração curta é simples, nem toda frase longa é sofisticada.", "Conector não torna automaticamente um texto coerente."]
    },
    literatura: {
      lead: "Literatura é uma forma de criação artística que trabalha com linguagem, imagens, vozes, ritmos, personagens, conflitos e visões de mundo. Ler literatura é interpretar como a obra produz sentidos, e não apenas decorar escolas literárias.",
      origin: "As tradições literárias nasceram em diferentes culturas, muitas vezes ligadas à oralidade, à memória coletiva, a rituais e à transmissão de narrativas. A escrita ampliou as possibilidades de registro, circulação e transformação dessas tradições. A literatura brasileira formou-se em condições coloniais, atravessadas por matrizes indígenas, africanas e europeias, e mudou conforme as relações sociais e políticas do país.",
      why: "A literatura permite imaginar experiências, questionar poderes, preservar memórias e experimentar formas de linguagem. O estudo histórico ajuda a perceber por que temas, estilos e formas mudam, mas uma obra não se reduz à época em que foi escrita.",
      how: "Uma obra constrói sentido pela relação entre narrador, foco narrativo, personagens, tempo, espaço, enredo, imagens, ritmo, gênero e escolhas linguísticas. O leitor combina pistas do texto com conhecimentos históricos e culturais, sem substituir a evidência textual por opinião livre.",
      core: [
        ["Forma e conteúdo", "O modo de narrar, o ritmo, a voz e as imagens participam daquilo que a obra significa."],
        ["Contexto", "O contexto ilumina conflitos e referências, mas não determina sozinho a interpretação."],
        ["Gêneros", "Romance, conto, poema, crônica, cordel e teatro organizam a experiência literária de maneiras distintas."],
        ["Movimentos literários", "São agrupamentos históricos úteis para perceber tendências compartilhadas, não caixas rígidas em que toda obra cabe perfeitamente."],
        ["Leitura de fragmento", "Observe quem fala, a situação, as palavras repetidas, as imagens, os contrastes e o que o trecho sugere sem declarar diretamente."]
      ],
      method: ["Leia a obra integral sempre que possível.", "Registre personagens, relações, conflitos e mudanças.", "Escolha passagens importantes e explique por que são relevantes.", "Relacione forma, linguagem e contexto.", "Ao responder, sustente a interpretação com marcas do texto."],
      applications: ["Comparar narradores de romances.", "Interpretar metáforas e símbolos.", "Reconhecer tensões de classe, raça, gênero, território e memória.", "Relacionar uma obra ao período sem reduzir sua complexidade."],
      cautions: ["Não confunda autor e narrador.", "Não conclua que uma obra representa toda uma sociedade.", "Resumo não substitui leitura.", "Movimento literário não define sozinho o sentido de cada passagem."]
    },
    redacao: {
      lead: "Redação é uma atividade de leitura, planejamento e escrita. Na prova da UNEB, o comando e o gênero solicitado determinam o formato; o treino central deve priorizar o texto dissertativo-argumentativo quando essa for a orientação do caderno.",
      origin: "A argumentação tem raízes antigas na retórica, em práticas de debate, deliberação e persuasão. A redação escolar contemporânea combina essa tradição com práticas de escrita formal, interpretação de temas públicos e avaliação por critérios. Não existe uma fórmula universal que sirva para qualquer proposta.",
      why: "Escrever permite organizar ideias, justificar decisões, explicar problemas e participar de discussões sociais. Em uma prova, a redação também demonstra leitura do comando, seleção de informações, clareza e domínio da escrita formal.",
      how: "Um texto argumentativo apresenta um ponto de vista, desenvolve razões que o sustentam, relaciona evidências e fecha o raciocínio. Cada parágrafo precisa cumprir uma função e conectar-se ao anterior. A conclusão deve decorrer dos argumentos, e não aparecer como uma solução desconectada.",
      core: [
        ["Tema e recorte", "Tema é o assunto proposto; recorte é o foco delimitado pelo comando. Ignorar o recorte pode gerar fuga parcial ou total."],
        ["Tese", "É a resposta central que o autor defende. Deve ser clara e possível de desenvolver."],
        ["Argumento", "É uma razão organizada para sustentar a tese. Precisa de explicação, evidência, exemplo pertinente ou relação causal."],
        ["Coesão", "Conectores, retomadas e progressão ligam os parágrafos, mas devem expressar relações lógicas verdadeiras."],
        ["Conclusão", "Retoma a linha de raciocínio e apresenta fechamento coerente. Uma proposta precisa estar conectada ao problema discutido."],
        ["Revisão", "Verifique atendimento ao tema, coerência, repetição, concordância, regência, pontuação e legibilidade."]
      ],
      method: ["Sublinhe o verbo de comando e o tipo textual solicitado.", "Escreva uma resposta de uma frase para o tema: essa será sua tese inicial.", "Escolha dois eixos de argumento que não sejam repetição um do outro.", "Planeje como cada argumento será explicado e exemplificado.", "Escreva a conclusão somente depois de saber o que foi demonstrado.", "Revise o texto com o barema da edição atual."],
      applications: ["Transformar textos motivadores em perguntas de planejamento.", "Criar duas teses diferentes para o mesmo tema.", "Comparar uma introdução vaga com uma introdução delimitada.", "Identificar generalizações, falsa causa e exemplos sem comprovação."],
      cautions: ["Não decorar redação pronta.", "Não inventar dados, leis, pesquisas ou citações.", "Não confundir tipo textual com gênero textual.", "Não aplicar automaticamente o modelo ENEM quando o barema e o comando são da UNEB."]
    },
    ingles: {
      lead: "A leitura em inglês no vestibular exige compreender ideias, relações e informações do texto. Traduzir todas as palavras costuma ser menos eficiente do que combinar contexto, vocabulário, gramática e estratégia de leitura.",
      origin: "O inglês atual resulta da evolução histórica de variedades germânicas levadas à Britânia, com influências do latim, do nórdico antigo, do francês normando e de outras línguas. Mudanças de som, vocabulário e gramática ocorreram durante séculos; por isso, a língua não foi planejada por uma única pessoa.",
      why: "O estudo do inglês amplia o acesso a informação científica, cultural, tecnológica e internacional. Na prova, a prioridade é compreender o texto e perceber como estruturas linguísticas contribuem para o sentido.",
      how: "O leitor combina leitura global (skimming), busca de informação específica (scanning), inferência por contexto e reconhecimento de estruturas. Pronomes retomam referentes, conectores organizam relações e tempos verbais situam ações.",
      core: [
        ["Main idea", "A ideia central responde ao que o texto comunica como um todo; não é apenas uma palavra repetida."],
        ["Context clues", "Definições, exemplos, contrastes e conectores ajudam a inferir palavras desconhecidas."],
        ["Verb tenses", "Tempos verbais situam ações e relações temporais; a interpretação depende também do contexto."],
        ["Reference", "Pronomes e expressões demonstrativas retomam pessoas, objetos ou ideias."],
        ["Connectors", "Because, although, however, therefore e moreover indicam relações diferentes; não podem ser trocados sem alterar o sentido."]
      ],
      method: ["Leia título, subtítulos e primeiro período.", "Identifique gênero e propósito do texto.", "Faça uma leitura global antes de procurar detalhes.", "Use o contexto para inferir palavras desconhecidas.", "Volte ao trecho que prova a resposta."],
      applications: ["Identificar a opinião do autor.", "Localizar uma data sem traduzir o parágrafo inteiro.", "Perceber contraste entre duas ideias.", "Distinguir cognatos verdadeiros de falsos cognatos."],
      cautions: ["Actually geralmente significa na verdade, não atualmente.", "Sensible geralmente significa sensato, não sensível.", "A palavra isolada pode ter mais de um significado."]
    },
    espanhol: {
      lead: "A leitura em espanhol exige reconhecer semelhanças com o português sem presumir que as duas línguas funcionam da mesma forma. O contexto define o significado de muitas palavras e construções.",
      origin: "O espanhol desenvolveu-se a partir do latim falado na Península Ibérica, em contato com línguas pré-romanas, germânicas e árabe-andalusinas, além de mudanças regionais posteriores. A expansão colonial e os processos políticos e culturais formaram variedades muito diversas na Espanha e na América.",
      why: "Estudar espanhol permite interpretar textos de diferentes países e reconhecer variação linguística. Para o vestibular, é decisivo compreender o contexto, os conectores, os tempos verbais e as divergências lexicais.",
      how: "A interpretação combina leitura global, localização de dados, reconhecimento de referências e análise gramatical em contexto. Falsos cognatos, pronomes e tempos verbais podem alterar o sentido da frase.",
      core: [
        ["Cognatos e falsos cognatos", "Parecidos na forma não são necessariamente iguais no significado: embarazada significa grávida; largo normalmente significa comprido."],
        ["Determinantes e pronomes", "Artigos, demonstrativos, possessivos e pronomes indicam referência e relação entre nomes e participantes."],
        ["Verbos", "Modo, tempo e aspecto indicam atitude, temporalidade e desenvolvimento da ação."],
        ["Conectores", "Aunque, sin embargo, por eso e además organizam concessão, oposição, consequência e adição."],
        ["Variação", "O espanhol apresenta variedades regionais legítimas de pronúncia, léxico e uso."]
      ],
      method: ["Leia o texto sem traduzir cada palavra.", "Identifique a situação comunicativa e o tema.", "Marque conectores e pronomes.", "Observe falsos cognatos e o campo semântico.", "Use a passagem como evidência para responder."],
      applications: ["Inferir a intenção de uma notícia.", "Interpretar uma campanha pública.", "Diferenciar sentido literal e figurado.", "Reconhecer variação regional sem chamar uma variedade de errada."],
      cautions: ["Não confunda embarazada com embaraçada.", "Não use a semelhança lexical como prova suficiente.", "O pronome pode aparecer em posição diferente do português."]
    },
    frances: {
      lead: "A compreensão de francês exige atenção a determinantes, pronomes, tempos verbais, negação e conectores. A leitura global e o contexto ajudam a superar lacunas de vocabulário.",
      origin: "O francês evoluiu do latim falado na Gália, com influências de línguas celtas e germânicas, especialmente o frâncico. A formação do francês padrão envolveu processos políticos, culturais e educacionais, sem eliminar a existência de variedades regionais e sociais.",
      why: "O francês oferece acesso a textos culturais, científicos e históricos de diferentes regiões do mundo. Na prova, o objetivo central é interpretar a mensagem, o ponto de vista e a organização linguística do texto.",
      how: "A leitura depende de reconhecimento de grupos nominais, formas verbais, pronomes, negação e conectores. A ordem dos elementos e as contrações com preposições e artigos ajudam a identificar relações sintáticas.",
      core: [
        ["Grupo nominal", "Artigos, determinantes, substantivos e adjetivos indicam referência, gênero e número."],
        ["Pronomes", "Pronomes pessoais, relativos, en e y substituem ou retomam complementos e referentes."],
        ["Tempos verbais", "Présent, imparfait, passé composé e futur simple situam ações e relações temporais."],
        ["Negação", "Estruturas como ne...pas, ne...plus e ne...jamais alteram o escopo da frase."],
        ["Conectores", "Mais, pourtant, donc, parce que e bien que constroem relações entre as ideias."]
      ],
      method: ["Observe título, gênero e situação.", "Localize verbos para identificar ações e temporalidade.", "Marque negações e conectores.", "Identifique a quem se referem os pronomes.", "Confirme a interpretação no trecho completo."],
      applications: ["Reconhecer a opinião em um artigo.", "Entender a sequência de acontecimentos.", "Localizar a informação principal de uma campanha.", "Interpretar oposição e concessão."],
      cautions: ["Não traduza palavra por palavra estruturas idiomáticas.", "Observe as contrações au, aux, du e des.", "O passé composé e o imparfait não expressam exatamente o mesmo aspecto."]
    },
    historia: {
      lead: "História investiga como sociedades mudam e permanecem ao longo do tempo. Ela não é apenas uma sequência de datas: é uma interpretação fundamentada em vestígios, documentos, relatos, imagens, objetos e outras evidências.",
      origin: "Povos antigos já registravam acontecimentos, genealogias, guerras e memórias. Na tradição grega, Heródoto e Tucídides são referências importantes para formas de investigação e relato do passado. A História como disciplina acadêmica moderna consolidou métodos de crítica documental, comparação e debate ao longo de séculos; não nasceu em um único momento.",
      why: "O estudo histórico ajuda a explicar a formação de instituições, desigualdades, identidades e conflitos. Também desenvolve a capacidade de reconhecer anacronismos, comparar perspectivas e avaliar como diferentes grupos registraram o passado.",
      how: "O historiador formula uma pergunta, localiza fontes, considera autoria e contexto, compara evidências e constrói uma interpretação. Fontes não falam sozinhas: precisam ser interrogadas e confrontadas.",
      core: [
        ["Tempo histórico", "Cronologia organiza datas; periodização divide processos em recortes interpretativos. Uma periodização é ferramenta, não lei natural."],
        ["Fonte histórica", "Pode ser escrita, oral, visual, material, sonora ou digital. Cada tipo exige perguntas próprias."],
        ["Causalidade", "Processos históricos geralmente têm causas múltiplas, escalas diferentes e consequências não planejadas."],
        ["Sujeitos históricos", "Estados, elites, trabalhadores, povos indígenas, pessoas escravizadas, mulheres e movimentos sociais atuam de formas diferentes."],
        ["Comparação", "Comparar sociedades exige observar contexto, período, instituições e diferenças, sem presumir que todos seguiram o mesmo caminho."]
      ],
      method: ["Localize o processo no tempo e no espaço.", "Identifique os grupos e instituições envolvidos.", "Separe causa, acontecimento e consequência.", "Leia a fonte considerando autoria, finalidade e público.", "Compare interpretações e evite explicações de causa única."],
      applications: ["Comparar Conjuração Baiana e Inconfidência Mineira.", "Relacionar Revolução Industrial e mudanças no trabalho.", "Interpretar uma fonte sobre escravidão.", "Reconhecer disputas de memória e identidade na Bahia."],
      cautions: ["Não confunda correlação com causa.", "Não projete valores atuais automaticamente sobre o passado.", "Não trate uma fonte isolada como retrato completo de uma sociedade.", "Não generalize a experiência de um grupo para todos."]
    },
    geografia: {
      lead: "Geografia estuda como fenômenos naturais e sociais organizam o espaço. Ela combina localização, escala, mapas, paisagens, redes, território, economia e ambiente.",
      origin: "Representações do espaço são muito antigas e surgiram de necessidades de orientação, agricultura, navegação, administração e comércio. A Geografia moderna se consolidou como campo científico nos séculos XVIII e XIX, combinando observações da natureza, cartografia e análise das sociedades.",
      why: "A Geografia ajuda a compreender por que atividades, pessoas, recursos e serviços se distribuem de maneira desigual. Também permite analisar riscos ambientais, mobilidade, urbanização, conflitos territoriais e relações entre lugares.",
      how: "Toda análise geográfica precisa considerar localização, escala, distribuição, conexão e processo. Um mapa representa informações selecionadas; sua leitura depende de título, legenda, escala, orientação, projeção e fonte.",
      core: [
        ["Espaço geográfico", "É produzido e transformado pelas relações entre sociedade e natureza."],
        ["Escala", "Pode ser cartográfica (relação entre mapa e terreno) ou geográfica (nível local, regional, nacional e global da análise)."],
        ["Território e lugar", "Território envolve relações de poder; lugar destaca experiência, pertencimento e cotidiano."],
        ["Paisagem", "É o conjunto de formas percebidas em um espaço, com marcas naturais e históricas."],
        ["Rede e fluxo", "Transportes, comunicação, comércio e migração conectam lugares e produzem desigualdades e dependências."],
        ["Ambiente", "Processos naturais e atividades humanas interagem; impactos precisam ser analisados por causa, escala e vulnerabilidade."]
      ],
      method: ["Identifique o fenômeno e sua localização.", "Leia a escala e a legenda do mapa ou gráfico.", "Observe distribuição e concentração.", "Relacione causas naturais e sociais.", "Explique efeitos em diferentes escalas."],
      applications: ["Interpretar mapas de clima e população.", "Comparar urbanização e desigualdades regionais.", "Analisar a posição da Bahia em redes logísticas.", "Relacionar uso da terra, água e impactos ambientais."],
      cautions: ["Não confunda latitude com longitude.", "Não confunda escala cartográfica com escala de análise.", "Toda projeção plana distorce alguma propriedade.", "Fenômenos ambientais raramente têm uma causa única."]
    },
    matematica: {
      lead: "Matemática é uma linguagem de relações, padrões, estruturas, medidas e argumentos. Fórmulas não são mágicas: elas resumem relações que podem ser construídas a partir de definições, propriedades, demonstrações ou observações.",
      origin: "Contagem e medida aparecem em muitas civilizações. Registros babilônicos e egípcios mostram técnicas para comércio, calendário, construção e administração. A tradição grega desenvolveu demonstrações geométricas; matemáticos indianos, chineses, árabes e europeus ampliaram sistemas numéricos, álgebra, trigonometria, cálculo e probabilidade. A matemática atual é uma construção coletiva e intercultural.",
      why: "Ela permite medir, comparar, prever, otimizar, representar incertezas e resolver problemas. Uma expressão algébrica é útil porque condensa um padrão que pode ser aplicado a muitos casos, desde que suas condições sejam respeitadas.",
      how: "A matemática parte de definições e hipóteses, usa operações e relações para construir conclusões, e testa se o resultado responde à pergunta. Em problemas, é essencial nomear variáveis, reconhecer unidades, escolher um modelo e verificar domínio e plausibilidade.",
      core: [
        ["Números e operações", "Representam quantidades e relações. Frações, razões, potências e raízes ajudam a expressar partes, escalas e crescimento."],
        ["Álgebra", "Usa letras para representar valores e relações desconhecidas ou variáveis. Equações descrevem condições que precisam ser satisfeitas."],
        ["Funções", "Relacionam entradas e saídas. O gráfico ajuda a visualizar domínio, comportamento, crescimento, decrescimento e extremos."],
        ["Geometria", "Estuda propriedades de formas, tamanhos, posições e transformações. Fórmulas de área e volume dependem de definições e demonstrações geométricas."],
        ["Probabilidade e estatística", "Tratam incerteza, contagem, dados e variabilidade. A interpretação é tão importante quanto o cálculo."],
        ["Matemática financeira", "Modela variação de dinheiro no tempo. Juros simples crescem linearmente; juros compostos aplicam taxa sobre saldo atualizado."]
      ],
      method: ["Traduza o enunciado em variáveis.", "Identifique dados, unidades e o que se pede.", "Escolha a relação e justifique por que ela se aplica.", "Resolva de forma organizada.", "Confira o domínio, a unidade e o sentido do resultado."],
      applications: ["Comparar descontos e aumentos sucessivos.", "Modelar trajetórias e áreas máximas.", "Analisar dados de uma pesquisa.", "Calcular probabilidade de eventos.", "Interpretar escalas, mapas e juros."],
      cautions: ["Uma fórmula pode depender de hipóteses específicas.", "Não misture porcentagem com pontos percentuais.", "Não arredonde cedo demais.", "Não use uma fórmula sem saber o que cada símbolo representa."]
    },
    fisica: {
      lead: "Física procura descrever e explicar fenômenos naturais por meio de modelos, experimentos, grandezas e leis. As equações expressam relações testáveis, mas só funcionam dentro de condições bem definidas.",
      origin: "A investigação da natureza existe desde a Antiguidade. A física moderna ganhou forma com a valorização de medidas e experimentos, especialmente nos trabalhos de Galileu e na síntese de Newton. Nos séculos seguintes, eletricidade, termodinâmica, ondas e física moderna ampliaram a descrição de fenômenos.",
      why: "A Física permite prever movimentos, entender máquinas, explicar eletricidade, calor, luz e som, além de orientar tecnologias. Seu poder está em relacionar observações quantitativas a modelos que podem ser testados.",
      how: "Comece por um sistema e um referencial; identifique grandezas, unidades e interações; escolha um modelo; escreva equações; resolva e compare com o comportamento físico esperado. Diagramas e gráficos são parte do raciocínio.",
      core: [
        ["Grandezas e unidades", "Medidas exigem unidade, instrumento, precisão e coerência dimensional."],
        ["Modelos", "Um modelo simplifica a realidade. MRU supõe trajetória reta e velocidade constante; gás ideal supõe partículas e interações idealizadas."],
        ["Leis e princípios", "Algumas relações são definições; outras são leis empíricas; outras são deduzidas de princípios e modelos. É importante distinguir essas origens."],
        ["Vetores", "Força, deslocamento, velocidade e aceleração têm módulo, direção e sentido. A soma vetorial não é mera soma de números."],
        ["Conservação", "Energia, quantidade de movimento e carga elétrica obedecem a princípios de conservação sob condições específicas."]
      ],
      method: ["Desenhe a situação e escolha o corpo ou sistema.", "Liste as grandezas conhecidas e a incógnita.", "Converta para unidades do SI.", "Escolha a lei e declare as hipóteses.", "Resolva e verifique dimensão, direção e plausibilidade."],
      applications: ["Calcular frenagem e aceleração.", "Entender forças em elevadores e rampas.", "Dimensionar circuitos simples.", "Relacionar temperatura e transferência de energia.", "Interpretar frequência, comprimento de onda e velocidade."],
      cautions: ["Velocidade não é o mesmo que aceleração.", "Massa não é peso.", "Ação e reação atuam em corpos diferentes.", "Leis empíricas podem não valer para todo material ou situação."]
    },
    quimica: {
      lead: "Química estuda a composição, a estrutura, as propriedades e as transformações da matéria. Ela conecta o que observamos a olho nu com modelos de átomos, moléculas, íons e energia.",
      origin: "Práticas de transformação de materiais existem desde o domínio do fogo, da cerâmica, da metalurgia e da fermentação. A Química moderna se consolidou quando medidas quantitativas, experimentos reproduzíveis e teorias sobre matéria e reação passaram a organizar o conhecimento. Lavoisier foi central para a transformação quantitativa da química; Mendeleev e Meyer contribuíram para a classificação periódica dos elementos.",
      why: "Compreender Química ajuda a explicar materiais, medicamentos, alimentos, combustíveis, água, poluição e processos industriais. A disciplina também permite avaliar impactos e segurança das transformações químicas.",
      how: "Uma reação reorganiza átomos: eles não desaparecem em uma reação química comum, mas se rearranjam. A equação balanceada representa a conservação dos átomos; a estequiometria usa os coeficientes para relacionar quantidades de reagentes e produtos.",
      core: [
        ["Modelo particulado", "A matéria é descrita por átomos, moléculas e íons. O modelo ajuda a explicar propriedades e transformações."],
        ["Estrutura atômica", "Número de prótons define o elemento; elétrons participam das ligações e das propriedades químicas."],
        ["Tabela periódica", "Organiza elementos por número atômico e revela padrões de propriedades."],
        ["Ligações e interações", "Ligações químicas mantêm átomos unidos; forças intermoleculares influenciam propriedades físicas."],
        ["Reações e conservação", "Equações balanceadas respeitam a conservação de cada elemento. Coeficientes representam proporções em quantidade de matéria."],
        ["Energia e velocidade", "Reações podem absorver ou liberar energia e ocorrer em velocidades diferentes, dependendo das condições."]
      ],
      method: ["Identifique substâncias, partículas e transformação.", "Escreva fórmulas corretas e balanceie a reação.", "Converta massa, volume e concentração para mol quando necessário.", "Use proporções estequiométricas.", "Confira unidades, excesso, limitante e rendimento."],
      applications: ["Entender rótulos e concentrações.", "Interpretar combustão e corrosão.", "Calcular reagentes em processos industriais.", "Relacionar acidez, bases e pH.", "Avaliar impactos de combustíveis, polímeros e resíduos."],
      cautions: ["Balancear equação altera coeficientes, não índices das fórmulas.", "Massa molar e massa da amostra não são a mesma coisa.", "A tabela periódica moderna é organizada por número atômico.", "Modelo ideal de gás não descreve perfeitamente toda condição."]
    },
    biologia: {
      lead: "Biologia investiga os seres vivos, suas estruturas, processos, relações, evolução e ambientes. Ela usa observação, comparação, experimentos, modelos e diferentes escalas de organização.",
      origin: "O conhecimento biológico começou com observações de plantas, animais, reprodução, alimentação e saúde. A microscopia ampliou o estudo das células; a teoria celular, a evolução por seleção natural e a genética transformaram a compreensão da vida. A Biologia contemporânea integra ecologia, biologia molecular, evolução, fisiologia e biotecnologia.",
      why: "Biologia ajuda a compreender corpo humano, saúde, biodiversidade, agricultura, epidemias, ambiente e hereditariedade. Também permite avaliar notícias científicas e políticas públicas relacionadas à vida.",
      how: "Os fenômenos biológicos são analisados em escalas: moléculas, células, tecidos, organismos, populações, comunidades e ecossistemas. Uma explicação pode envolver mecanismos imediatos e processos evolutivos de longo prazo.",
      core: [
        ["Célula", "Unidade estrutural e funcional dos seres vivos. Membranas, organelas e material genético participam das atividades celulares."],
        ["Metabolismo", "Conjunto de reações que transformam matéria e energia, incluindo respiração, fermentação e fotossíntese."],
        ["Hereditariedade", "A informação genética é transmitida por reprodução e reorganizada por processos como meiose e recombinação."],
        ["Evolução", "Populações mudam ao longo das gerações. Seleção natural, mutação, deriva e fluxo gênico influenciam a variação."],
        ["Ecologia", "Analisa relações entre organismos e ambiente, fluxo de energia, ciclos de matéria e dinâmica de populações."],
        ["Saúde", "Envolve agentes biológicos, ambiente, condições sociais, prevenção e sistemas de cuidado."]
      ],
      method: ["Identifique a escala biológica da questão.", "Diferencie estrutura e função.", "Descreva o mecanismo passo a passo.", "Separe explicação individual de explicação evolutiva.", "Use esquemas, ciclos e relações causais sem perder as condições do processo."],
      applications: ["Explicar como vacinas estimulam memória imune.", "Interpretar um cruzamento genético.", "Relacionar desmatamento e biodiversidade.", "Comparar fotossíntese e respiração.", "Entender relações ecológicas e saúde coletiva."],
      cautions: ["Evolução não é progresso dirigido.", "Indivíduos não evoluem geneticamente ao longo da vida; populações mudam entre gerações.", "Vírus não são células.", "Genótipo não determina sozinho todos os aspectos do fenótipo."]
    }
  };

  const moduleGuides = {
    "historia|1. Antiguidade": {
      what: "Compreenda as sociedades antigas como organizações diversas. Compare recursos naturais, formas de trabalho, crenças, instituições políticas e hierarquias.",
      why: "As primeiras cidades, Estados, sistemas de escrita, legislações e redes comerciais ajudam a explicar formas posteriores de poder e organização social.",
      how: "Use uma matriz de comparação: localização, período, economia, trabalho, poder, religião e cultura. Não trate Egito, Mesopotâmia, Grécia e Roma como uma única civilização.",
      focus: ["cidades e formação do Estado", "agricultura e recursos hídricos", "cidadania e escravidão", "impérios e circulação cultural"]
    },
    "historia|2. Mundo medieval": {
      what: "Investigue relações de dependência, poder local, produção agrária, instituições religiosas, comércio e diversidade cultural.",
      why: "A ideia de uma Idade Média uniforme é uma simplificação. O período envolve diferentes regiões, sociedades e transformações.",
      how: "Diferencie feudalismo europeu, cidades, rotas comerciais e sociedades islâmicas; use cronologia sem supor que todas as regiões mudaram ao mesmo tempo.",
      focus: ["terra e relações de dependência", "poder político e religioso", "cidades e comércio", "formação e expansão do mundo islâmico"]
    },
    "historia|3. Modernidade e colonização": {
      what: "Estude expansão marítima, formação de Estados, conquista e colonização como processos conectados a comércio, guerra, religião e disputa por trabalho e recursos.",
      why: "A colonização reorganizou territórios e populações, criou circuitos atlânticos e sustentou formas violentas de exploração.",
      how: "Identifique agentes, interesses, tecnologias, rotas e populações afetadas. Compare os projetos coloniais e dê atenção à experiência indígena e africana.",
      focus: ["expansão europeia", "sistema colonial", "escravização e resistência", "fundação e papel de Salvador"]
    },
    "historia|4. Revoluções burguesas": {
      what: "Analise a crise do Antigo Regime, as ideias iluministas, as revoluções e os diferentes projetos de cidadania e independência.",
      why: "Esses processos transformaram a legitimidade política, a linguagem de direitos e as relações entre metrópoles e colônias.",
      how: "Compare causas, grupos participantes, objetivos, etapas e limites. Observe quem foi incluído ou excluído dos direitos reivindicados.",
      focus: ["Iluminismo", "revoluções Inglesa e Francesa", "independências", "Haiti e movimentos coloniais na Bahia e em Minas"]
    },
    "historia|5. Capitalismo industrial": {
      what: "Entenda como mecanização, energia, fábrica, propriedade, mercado e novas relações de trabalho transformaram a produção.",
      why: "A industrialização reorganizou cidades, classes sociais, transportes, comércio mundial e formas de exploração do trabalho.",
      how: "Relacione inovação técnica, investimento, matéria-prima, mão de obra, mercados e ideologias. Compare liberalismo e críticas socialistas.",
      focus: ["máquinas e energia", "trabalho fabril", "movimento operário", "imperialismo e mercados"]
    },
    "historia|6. Estado brasileiro": {
      what: "Estude a construção do Estado brasileiro, disputas entre centralização e autonomia, escravidão, economia e conflitos sociais.",
      why: "A Independência não eliminou estruturas coloniais; instituições, trabalho e direitos foram disputados durante o Império.",
      how: "Organize o período por constituições, atores políticos, economia, escravidão, resistências e conflitos internos e externos.",
      focus: ["Primeiro Reinado e Regências", "Segundo Reinado", "escravidão e imigração", "Guerra do Paraguai e movimentos sociais"]
    },
    "historia|7. Crise do capitalismo liberal": {
      what: "Relacione guerras, revoluções, crises econômicas, regimes totalitários e transformações políticas no século XX.",
      why: "A crise das democracias liberais e do capitalismo alterou instituições, fronteiras, ideologias e relações internacionais.",
      how: "Construa uma linha do tempo conectando causas e consequências; compare os regimes sem apagar suas diferenças.",
      focus: ["Primeira Guerra", "Revolução Russa", "crise de 1929", "Era Vargas e Segunda Guerra"]
    },
    "historia|8. Guerra Fria ao mundo contemporâneo": {
      what: "Analise rivalidade entre blocos, descolonização, revoluções, ditaduras, globalização e novas disputas internacionais.",
      why: "O mundo contemporâneo foi moldado por conflitos ideológicos, emancipação colonial, tecnologia, comércio e novos atores políticos.",
      how: "Combine escala local e global; identifique interesses, alianças, ideologias, recursos e resistência social.",
      focus: ["Guerra Fria", "África e Ásia", "América Latina", "globalização, China e ordem multipolar"]
    },
    "geografia|1. Geografia e organização espacial": {
      what: "Aprenda a observar a Terra como sistema físico e o espaço como resultado da interação entre natureza e sociedade.",
      why: "A leitura espacial depende de localização, escala e representação. Sem esses fundamentos, mapas e dados podem ser interpretados incorretamente.",
      how: "Comece por coordenadas e escala; depois relacione relevo, clima, água, solo e vegetação aos processos sociais.",
      focus: ["cartografia e projeções", "movimentos da Terra", "subsistemas naturais", "questões ambientais"]
    },
    "geografia|2. Organização do espaço mundial": {
      what: "Investigue como população, produção, cidades, energia e redes se organizam no mundo.",
      why: "A distribuição de riqueza, oportunidades, recursos e riscos é desigual e muda conforme a economia e a política.",
      how: "Compare países e regiões usando indicadores, mapas e séries temporais; pergunte quem ganha, quem perde e em qual escala.",
      focus: ["população e migrações", "agricultura e indústria", "urbanização e energia", "geopolítica e comércio"]
    },
    "geografia|3. Organização do espaço brasileiro": {
      what: "Estude a formação territorial do Brasil, suas regiões, redes, atividades econômicas e desigualdades socioespaciais.",
      why: "As características nacionais e regionais resultam de processos históricos, naturais, políticos e econômicos combinados.",
      how: "Compare escalas nacional, regional e local; observe a formação do Nordeste e as particularidades da Bahia.",
      focus: ["população e emprego", "estrutura agrária", "industrialização e energia", "Nordeste e Bahia"]
    },
    "matematica|1. Lógica matemática": {
      what: "Estude como enunciados podem ser avaliados como verdadeiros ou falsos e como combinar condições.",
      why: "A lógica formaliza argumentos, evita contradições e sustenta demonstrações e raciocínios matemáticos.",
      how: "Identifique proposições, conectivos, negações e condições; monte tabelas-verdade quando necessário.",
      focus: ["proposições", "conectivos", "negação", "sentenças abertas e quantificadores"]
    },
    "matematica|2. Números": {
      what: "Compreenda conjuntos numéricos, operações, padrões, contagem e incerteza.",
      why: "Esses instrumentos nasceram de necessidades de contar, medir, negociar, construir calendários, comparar quantidades e decidir sob incerteza.",
      how: "Identifique o conjunto e as propriedades envolvidas; em contagem, pergunte se a ordem importa; em probabilidade, verifique equiprobabilidade.",
      focus: ["números e propriedades", "sequências, PA e PG", "arranjos e combinações", "probabilidade e Binômio de Newton"]
    },
    "matematica|3. Álgebra": {
      what: "Use símbolos para representar relações, incógnitas, padrões e dependência entre grandezas.",
      why: "A álgebra permite resolver famílias de problemas sem depender de valores numéricos particulares. Suas raízes incluem problemas antigos de medida, partilha e equações.",
      how: "Defina variáveis, traduza condições para expressões, resolva e interprete as soluções no contexto.",
      focus: ["polinômios e equações", "funções e gráficos", "exponencial e logaritmo", "matrizes e sistemas"]
    },
    "matematica|4. Geometria e medidas": {
      what: "Estude propriedades de figuras, relações métricas, posições, áreas, volumes e transformações.",
      why: "A geometria se desenvolveu em contato com medição de terras, construção, astronomia e demonstrações. Algumas relações eram conhecidas muito antes de seus nomes atuais.",
      how: "Faça desenho, marque medidas e ângulos, identifique o teorema e justifique sua aplicação.",
      focus: ["geometria plana", "geometria espacial", "geometria analítica", "trigonometria"]
    },
    "matematica|5. Proporcionalidade e finanças": {
      what: "Modele relações proporcionais, variações percentuais e crescimento do dinheiro no tempo.",
      why: "Proporções e juros foram essenciais em comércio, empréstimos, medidas, impostos e planejamento. O modelo depende do modo como a taxa incide sobre o capital.",
      how: "Converta porcentagem em taxa decimal, identifique a base de cálculo e diferencie crescimento linear de multiplicativo.",
      focus: ["razão e proporção", "porcentagem", "juros simples", "juros compostos"]
    },
    "matematica|6. Tratamento da informação": {
      what: "Organize, resuma e interprete dados sem perder de vista como foram coletados.",
      why: "A estatística surgiu e se desenvolveu em conexão com administração pública, demografia, jogos de azar, ciência e tomada de decisões.",
      how: "Observe população, amostra, variável, unidade, escala e medidas; compare média, mediana e dispersão.",
      focus: ["tabelas e gráficos", "média, mediana e moda", "dispersão", "leitura crítica de indicadores"]
    },
    "fisica|1. Grandezas físicas": {
      what: "Aprenda a medir fenômenos e expressá-los com números, unidades, direção, escala e incerteza.",
      why: "A Física moderna depende de medidas comparáveis. O Sistema Internacional permite que resultados produzidos em lugares diferentes possam ser confrontados.",
      how: "Escolha a grandeza, instrumento e unidade; verifique dimensão, prefixos e algarismos significativos.",
      focus: ["notação científica", "vetores", "SI", "gráficos e proporcionalidade"]
    },
    "fisica|2. Mecânica": {
      what: "Descreva movimentos e explique suas mudanças por meio das forças e das interações.",
      why: "A mecânica se desenvolveu para explicar fenômenos cotidianos e movimentos celestes. Galileu e Newton ajudaram a transformar observações em modelos quantitativos.",
      how: "Separe Cinemática (descrever movimento) de Dinâmica (explicar suas causas); escolha referencial e sistema; desenhe vetores e forças.",
      focus: ["posição, velocidade e aceleração", "MRU e MRUV", "Leis de Newton", "energia e quantidade de movimento"]
    },
    "fisica|3. Termodinâmica": {
      what: "Estude temperatura, calor, energia interna, trabalho e transformações térmicas.",
      why: "A investigação do calor ganhou força com máquinas a vapor e processos industriais. A termodinâmica ajudou a entender limites de conversão de energia.",
      how: "Diferencie temperatura de energia transferida; identifique sistema e vizinhança; use conservação de energia e condições do processo.",
      focus: ["escalas e dilatação", "calorimetria", "transferência de calor", "gases e máquinas térmicas"]
    },
    "fisica|4. Oscilações, ondas e óptica": {
      what: "Explique fenômenos periódicos e a propagação de perturbações, incluindo som e luz.",
      why: "Estudos de vibração, acústica e luz surgiram de necessidades de música, comunicação, instrumentos e explicação da visão.",
      how: "Identifique frequência, período, amplitude, comprimento de onda e meio; em óptica, desenhe raios e use geometria.",
      focus: ["movimento harmônico", "ondas e fenômenos ondulatórios", "som", "espelhos e lentes"]
    },
    "fisica|5. Eletromagnetismo": {
      what: "Estude cargas, campos, potencial, corrente, resistência e magnetismo.",
      why: "Experimentos com eletrização, pilhas, magnetismo e circuitos no século XVIII e XIX transformaram fenômenos antes separados em uma teoria integrada.",
      how: "Desenhe o circuito ou campo; identifique fontes, elementos e caminhos de carga; aplique leis sob suas condições.",
      focus: ["carga e campo", "Lei de Coulomb", "corrente e resistência", "indução e magnetismo"]
    },
    "fisica|6. Teoria da Relatividade (título do edital; subitens sobre fenômenos nucleares)": {
      what: "Estude os subitens explicitamente listados no programa: radioatividade, decaimento, meia-vida, fissão e fusão nuclear.",
      why: "A descoberta da radioatividade no fim do século XIX e o estudo do núcleo atômico no século XX transformaram a compreensão da matéria e da energia.",
      how: "Diferencie emissão alfa, beta e gama quando exigido; acompanhe conservação de número de massa e número atômico; modele decaimento por frações de meia-vida.",
      focus: ["radioatividade", "meia-vida", "fissão", "fusão"]
    },
    "quimica|I. Propriedades e estrutura da matéria": {
      what: "Investigue como a matéria é classificada e como a estrutura microscópica explica propriedades macroscópicas.",
      why: "A teoria atômica, a análise experimental e a periodicidade permitiram organizar milhares de observações sobre materiais e reações.",
      how: "Vá do fenômeno observável ao modelo de partículas; diferencie substância, mistura, átomo, íon, molécula e ligação.",
      focus: ["misturas e separação", "modelos atômicos", "tabela periódica", "ligações e funções químicas"]
    },
    "quimica|II. Transformações da matéria": {
      what: "Estude como substâncias se transformam, em que proporções, com que velocidade e com que variação de energia.",
      why: "A Química quantitativa consolidou-se quando massa, gases e composição passaram a ser medidos sistematicamente.",
      how: "Balanceie equações; use conservação de átomos; converta dados para mol; analise equilíbrio, velocidade e energia.",
      focus: ["soluções e gases", "reações e estequiometria", "cinética e equilíbrio", "termoquímica e eletroquímica"]
    },
    "quimica|III. Tópicos importantes da Química Orgânica e Inorgânica": {
      what: "Relacione estruturas moleculares a materiais, combustíveis, biomoléculas e processos industriais.",
      why: "O avanço da análise estrutural e da indústria permitiu compreender substâncias naturais e sintetizar materiais novos.",
      how: "Reconheça grupos funcionais, propriedades, reatividade, cadeia carbônica e impactos ambientais.",
      focus: ["carboidratos, proteínas e lipídios", "petróleo e biogás", "polímeros", "processos industriais e metalurgia"]
    },
    "biologia|1. Organização da célula": {
      what: "Observe a célula como unidade de organização, compartimentação, troca e controle da atividade biológica.",
      why: "A microscopia permitiu observar estruturas invisíveis a olho nu e contribuiu para o desenvolvimento da teoria celular.",
      how: "Relacione estrutura e função; compare procariontes e eucariontes; acompanhe a passagem de substâncias pela membrana.",
      focus: ["membrana", "citoplasma e organelas", "material genético", "procariontes e eucariontes"]
    },
    "biologia|2. Obtenção de energia": {
      what: "Compreenda como organismos obtêm, transformam e utilizam energia química.",
      why: "O estudo do metabolismo conectou fisiologia, química e evolução, explicando como a vida mantém organização e atividade.",
      how: "Compare reagentes, produtos, localização celular e balanço energético de fermentação, fotossíntese e respiração.",
      focus: ["ATP", "fermentação", "fotossíntese", "respiração celular"]
    },
    "biologia|3. Continuidade da célula eucariótica": {
      what: "Estude como células crescem, copiam DNA e se dividem, mantendo ou reorganizando a informação genética.",
      why: "O estudo da divisão celular e da hereditariedade explicou crescimento, renovação, reprodução e transmissão de características.",
      how: "Organize ciclo celular, interfase, mitose e processos de expressão gênica; não confunda divisão celular com síntese de proteína.",
      focus: ["ciclo celular", "mitose", "DNA e RNA", "cromossomos"]
    },
    "biologia|4. Estruturação da vida": {
      what: "Classifique a diversidade da vida e compare características de grandes grupos de organismos.",
      why: "A classificação surgiu de necessidades de organizar observações e foi transformada pela teoria evolutiva e por evidências moleculares.",
      how: "Use características celulares, modo de nutrição, reprodução, parentesco evolutivo e critérios de classificação.",
      focus: ["taxonomia e nomenclatura", "domínios e reinos", "fungos e protistas", "plantas e animais"]
    },
    "biologia|5. Continuidade dos organismos": {
      what: "Compare estratégias de reprodução e entenda como elas influenciam continuidade e variabilidade.",
      why: "A reprodução mantém linhagens e permite a transmissão de material genético; a reprodução sexuada combina informações hereditárias.",
      how: "Diferencie formação de gametas, fecundação, desenvolvimento e reprodução assexuada; conecte meiose a variabilidade.",
      focus: ["assexuada e sexuada", "meiose", "reprodução vegetal e animal", "reprodução humana"]
    },
    "biologia|6. Hereditariedade e variabilidade": {
      what: "Explique como características hereditárias são transmitidas e por que indivíduos de uma população variam.",
      why: "Os experimentos de Mendel, a teoria cromossômica e a biologia molecular construíram o campo da genética moderna.",
      how: "Defina alelos, genótipo e fenótipo; monte gametas e cruzamentos; considere ambiente e limites dos modelos simples.",
      focus: ["Mendel", "padrões pós-mendelianos", "genótipo e ambiente", "evolução e variabilidade"]
    },
    "biologia|7. Relações entre os seres vivos": {
      what: "Estude interações entre organismos, populações, comunidades e ecossistemas.",
      why: "A ecologia desenvolveu-se para compreender distribuição, abundância, interdependência e funcionamento dos ambientes.",
      how: "Identifique níveis de organização, fluxo de energia, ciclos de matéria e tipo de relação ecológica.",
      focus: ["populações", "cadeias e teias alimentares", "ciclos biogeoquímicos", "relações ecológicas"]
    },
    "biologia|8. Ações humanas e biosfera": {
      what: "Analise como atividades humanas alteram ecossistemas e como a biotecnologia modifica processos biológicos.",
      why: "Industrialização, agricultura intensiva e novas tecnologias tornaram mais visíveis os impactos ambientais e dilemas éticos.",
      how: "Relacione atividade, impacto, escala, grupo afetado e política de mitigação; diferencie risco científico de opinião.",
      focus: ["poluição e biodiversidade", "transgênicos", "ética e biotecnologia", "conservação"]
    },
    "biologia|9. Saúde e compreensão da vida": {
      what: "Interprete processos de saúde coletiva, epidemias e endemias considerando agente, hospedeiro e ambiente.",
      why: "A epidemiologia desenvolveu-se para identificar padrões de adoecimento e orientar prevenção e políticas de saúde.",
      how: "Observe transmissão, incidência, prevalência, prevenção, saneamento, vacinação e condições sociais.",
      focus: ["epidemias e endemias", "transmissão", "prevenção", "determinantes sociais da saúde"]
    },
    "biologia|10. Surgimento da vida": {
      what: "Estude hipóteses científicas sobre origem e evolução inicial da vida, distinguindo evidências de explicações testáveis.",
      why: "A origem da vida é uma questão científica investigada por química prebiótica, geologia, biologia molecular e estudos de evolução.",
      how: "Compare modelos, condições ambientais, formação de moléculas orgânicas, compartimentalização e sistemas de replicação.",
      focus: ["evolução química", "biopolímeros", "compartimentalização", "progenoto e mecanismos genéticos"]
    }
  };

  const formulas = {
    "mat-porcentagem": [
      {
        name: "Porcentagem como razão por 100",
        equation: "p% = p/100",
        origin: "A expressão “por cento” significa literalmente “a cada cem”. A notação percentual consolidou-se historicamente no comércio, na contabilidade, em impostos e em comparações proporcionais. Não existe uma única fórmula inventada por uma pessoa: é uma forma de escrever uma razão com denominador 100.",
        why: "Uma base comum facilita comparar partes de quantidades diferentes, como descontos, pesquisas e taxas.",
        derivation: ["Uma razão compara uma parte com um todo: parte/todo.", "Para expressar a razão em centésimos, multiplicamos a fração por 100/100 sem mudar seu valor.", "O número que representa quantos centésimos existem é escrito com o símbolo %. Assim, 0,25 = 25/100 = 25%."],
        symbols: [["p", "número percentual"], ["%", "por cento, isto é, dividido por 100"]],
        conditions: "A porcentagem precisa ter uma base de comparação explícita. 20% de 50 não é a mesma quantidade que 20% de 200.",
        example: "15% de 240 = 0,15 × 240 = 36.",
        warning: "Aumentos e descontos sucessivos são aplicados sobre bases atualizadas; não some taxas automaticamente."
      }
    ],
    "mat-pa-pg": [
      {
        name: "Termo geral da progressão aritmética",
        equation: "aₙ = a₁ + (n − 1)r",
        origin: "Progressões surgem do reconhecimento de padrões em sequências. Não há um inventor único: regularidades de contagem, calendários, comércio e matemática recreativa foram estudadas em diferentes tradições.",
        why: "A fórmula permite descobrir qualquer termo sem listar todos os anteriores.",
        derivation: ["Em uma PA, cada termo é o anterior mais a razão r.", "a₂ = a₁ + r; a₃ = a₁ + 2r; a₄ = a₁ + 3r.", "Para chegar ao termo n, são dados n − 1 passos desde o primeiro termo.", "Por isso, aₙ = a₁ + (n − 1)r."],
        symbols: [["aₙ", "termo que ocupa a posição n"], ["a₁", "primeiro termo"], ["n", "posição do termo"], ["r", "diferença constante entre termos consecutivos"]],
        conditions: "A diferença entre termos consecutivos deve ser constante.",
        example: "Na sequência 4, 7, 10, 13..., a₁ = 4 e r = 3. O 10º termo é 4 + 9×3 = 31.",
        warning: "O fator é n − 1, não n, porque do primeiro ao segundo termo existe apenas um intervalo."
      },
      {
        name: "Soma dos n primeiros termos de uma PA",
        equation: "Sₙ = n(a₁ + aₙ)/2",
        origin: "A ideia de parear primeiro e último termo é uma estratégia clássica de soma de sequências; relatos populares associam uma versão a Gauss, mas a técnica não deve ser tratada como invenção exclusiva dele.",
        why: "A soma permite calcular grandes sequências sem adicionar termo por termo.",
        derivation: ["Escreva S = a₁ + a₂ + ... + aₙ.", "Escreva a mesma soma ao contrário: S = aₙ + aₙ₋₁ + ... + a₁.", "Somando linha com linha, cada coluna resulta em a₁ + aₙ.", "Existem n colunas: 2S = n(a₁ + aₙ).", "Dividindo por 2, chega-se à fórmula."],
        symbols: [["Sₙ", "soma dos n primeiros termos"], ["n", "quantidade de termos"], ["a₁", "primeiro termo"], ["aₙ", "último termo somado"]],
        conditions: "A sequência deve ser uma PA e aₙ deve ser o termo de posição n.",
        example: "Na PA 2, 5, 8, 11, 14, S₅ = 5(2 + 14)/2 = 40.",
        warning: "Não use o último termo da sequência inteira se a questão pedir a soma até uma posição diferente."
      },
      {
        name: "Termo geral da progressão geométrica",
        equation: "aₙ = a₁ · qⁿ⁻¹",
        origin: "Progressões multiplicativas aparecem em juros, escalas, duplicações e problemas de crescimento. A regra é consequência direta da repetição de uma mesma razão multiplicativa.",
        why: "Modela situações em que a quantidade é multiplicada por um fator constante a cada etapa.",
        derivation: ["Em uma PG, cada termo é o anterior multiplicado por q.", "a₂ = a₁q; a₃ = a₁q²; a₄ = a₁q³.", "Para chegar à posição n, repetimos a multiplicação n − 1 vezes.", "Assim, aₙ = a₁qⁿ⁻¹."],
        symbols: [["a₁", "primeiro termo"], ["q", "razão multiplicativa"], ["n", "posição"], ["aₙ", "termo procurado"]],
        conditions: "A razão entre termos consecutivos deve ser constante; q pode ser positiva, negativa ou zero conforme o caso.",
        example: "Na PG 3, 6, 12, 24..., q = 2. O 6º termo é 3 × 2⁵ = 96.",
        warning: "A razão q é obtida dividindo termo posterior pelo anterior, não subtraindo."
      }
    ],
    "mat-funcao-segundo": [
      {
        name: "Fórmula resolutiva da equação quadrática",
        equation: "x = (−b ± √(b² − 4ac))/(2a)",
        origin: "Métodos equivalentes ao completar quadrados eram usados em problemas babilônicos muitos séculos antes da notação algébrica atual. A fórmula moderna é resultado de uma longa evolução da álgebra; não é correto atribuí-la simplesmente a uma única pessoa.",
        why: "Resolve equações ax² + bx + c = 0 e permite determinar onde o gráfico da função quadrática cruza o eixo x.",
        derivation: ["Comece por ax² + bx + c = 0, com a ≠ 0.", "Divida todos os termos por a: x² + (b/a)x + c/a = 0.", "Passe c/a para o outro lado: x² + (b/a)x = −c/a.", "Some aos dois lados o quadrado da metade do coeficiente de x: (b/2a)².", "O lado esquerdo vira um quadrado perfeito: (x + b/2a)² = (b² − 4ac)/(4a²).", "Extraia a raiz quadrada dos dois lados, considerando os sinais ±, e isole x."],
        symbols: [["a", "coeficiente de x², diferente de zero"], ["b", "coeficiente de x"], ["c", "termo independente"], ["Δ = b² − 4ac", "discriminante"], ["±", "possibilidades da raiz quadrada"]],
        conditions: "É válida para equações quadráticas com a diferente de zero. Se Δ < 0, não há raízes reais.",
        example: "x² − 5x + 6 = 0: Δ = 25 − 24 = 1; x = (5 ± 1)/2, portanto x = 2 ou x = 3.",
        warning: "O ± produz duas possibilidades. Não esqueça de dividir toda a expressão por 2a."
      }
    ],
    "mat-probabilidade": [
      {
        name: "Probabilidade clássica",
        equation: "P(A) = número de casos favoráveis / número de casos possíveis",
        origin: "A teoria matemática das probabilidades desenvolveu-se especialmente a partir de problemas de jogos de azar. A correspondência entre Blaise Pascal e Pierre de Fermat, em 1654, é um marco importante, mas contribuições anteriores e posteriores também foram essenciais.",
        why: "Permite quantificar a chance de um evento em um modelo de resultados possíveis.",
        derivation: ["Considere um espaço amostral finito com resultados igualmente prováveis.", "Cada resultado tem a mesma parcela da probabilidade total 1.", "Se existem N resultados, cada um vale 1/N.", "Se o evento A contém F resultados, sua probabilidade é F parcelas de 1/N: F/N."],
        symbols: [["P(A)", "probabilidade do evento A"], ["F", "quantidade de casos favoráveis"], ["N", "quantidade de casos possíveis"]],
        conditions: "A fórmula exige um espaço amostral finito e resultados equiprováveis. Se os resultados não tiverem a mesma chance, é necessário outro modelo.",
        example: "Em um dado honesto, sair número par tem 3 casos favoráveis entre 6: P = 3/6 = 1/2.",
        warning: "Não conte resultados como equiprováveis sem justificativa. Em escolhas, verifique se a ordem importa e se há reposição."
      },
      {
        name: "Combinação sem repetição",
        equation: "C(n,p) = n!/[p!(n − p)!]",
        origin: "A análise combinatória desenvolveu métodos para contar possibilidades em jogos, calendários, problemas de herança, arranjos e estudos de probabilidade. O triângulo de Pascal aparece em várias tradições matemáticas antes de Pascal.",
        why: "Conta grupos em que a ordem dos elementos não altera o resultado.",
        derivation: ["Primeiro conte escolhas ordenadas de p elementos entre n: n(n−1)...(n−p+1).", "Isso corresponde a n!/(n−p)!.", "Cada grupo foi contado p! vezes, uma para cada ordem possível dos mesmos elementos.", "Divida por p! para remover repetições: C(n,p) = n!/[p!(n−p)!]."],
        symbols: [["n", "quantidade total disponível"], ["p", "quantidade escolhida"], ["!", "fatorial: produto dos inteiros positivos até o número"]],
        conditions: "Usada quando a ordem não importa e não há repetição de elementos.",
        example: "Escolher 2 representantes entre 5 pessoas: C(5,2) = 5!/(2!3!) = 10 duplas.",
        warning: "Se cargos forem diferentes (presidente e vice), a ordem importa; não use combinação."
      }
    ],
    "mat-geometria-plana": [
      {
        name: "Teorema de Pitágoras",
        equation: "a² + b² = c²",
        origin: "Relações entre lados de triângulos retângulos eram conhecidas em tradições matemáticas antigas, inclusive na Babilônia, antes de Pitágoras. A atribuição do nome está ligada à tradição grega; a prova e a história são mais complexas do que a ideia de uma invenção individual.",
        why: "Relaciona os comprimentos dos lados de um triângulo retângulo e fundamenta cálculos de distância, diagonal, geometria analítica e trigonometria.",
        derivation: ["Considere um triângulo retângulo com catetos a e b e hipotenusa c.", "Construa um quadrado de lado a + b e organize quatro triângulos congruentes dentro dele.", "Compare a área do quadrado grande com a soma das áreas dos quatro triângulos e do quadrado central de lado c.", "A igualdade das áreas, após simplificação, leva a a² + b² = c². Existem várias demonstrações geométricas equivalentes."],
        symbols: [["a e b", "catetos, lados que formam o ângulo reto"], ["c", "hipotenusa, lado oposto ao ângulo reto"]],
        conditions: "Só se aplica diretamente a triângulos retângulos.",
        example: "Catetos 3 cm e 4 cm: c² = 9 + 16 = 25; c = 5 cm.",
        warning: "A hipotenusa é sempre o maior lado e fica oposta ao ângulo de 90°."
      },
      {
        name: "Área do triângulo",
        equation: "A = (b · h)/2",
        origin: "A fórmula resulta da comparação com a área de um paralelogramo: dois triângulos congruentes podem formar um paralelogramo de mesma base e altura.",
        why: "Mede a região interna do triângulo, independentemente de sua inclinação.",
        derivation: ["A área do paralelogramo de base b e altura h é b·h.", "Uma diagonal divide o paralelogramo em dois triângulos de mesma área.", "Cada triângulo corresponde à metade: A = b·h/2."],
        symbols: [["b", "comprimento da base"], ["h", "altura perpendicular à base"]],
        conditions: "A altura deve ser perpendicular à reta que contém a base.",
        example: "Base 10 cm e altura 6 cm: A = 10×6/2 = 30 cm².",
        warning: "A altura não é necessariamente um dos lados inclinados."
      }
    ],
    "mat-analitica": [
      {
        name: "Distância entre dois pontos no plano",
        equation: "d = √[(x₂ − x₁)² + (y₂ − y₁)²]",
        origin: "A fórmula é uma aplicação do teorema de Pitágoras ao plano cartesiano, cuja organização moderna foi desenvolvida na geometria analítica associada a Descartes e Fermat.",
        why: "Calcula a menor distância em linha reta entre duas coordenadas.",
        derivation: ["Os pontos formam os extremos de um segmento.", "A diferença horizontal é Δx = x₂ − x₁; a diferença vertical é Δy = y₂ − y₁.", "Essas diferenças são catetos de um triângulo retângulo.", "Pelo teorema de Pitágoras, d² = (Δx)² + (Δy)². Extraindo a raiz positiva, obtemos a distância."],
        symbols: [["(x₁,y₁)", "coordenadas do primeiro ponto"], ["(x₂,y₂)", "coordenadas do segundo ponto"], ["d", "distância não negativa"]],
        conditions: "Pontos no plano cartesiano com eixos perpendiculares e escala consistente.",
        example: "Entre (1,2) e (4,6): d = √(3² + 4²) = 5.",
        warning: "Subtraia coordenadas correspondentes; não some x com y antes de elevar ao quadrado."
      }
    ],
    "mat-juros-simples": [
      {
        name: "Juros simples",
        equation: "J = C · i · t; M = C(1 + it)",
        origin: "Juros e empréstimos são registrados desde sociedades antigas. A expressão matemática moderna resume um modelo em que a taxa incide sempre sobre o capital inicial.",
        why: "Modela crescimento linear de juros quando o cálculo não incorpora juros acumulados ao capital a cada período.",
        derivation: ["Em cada período, o juro é C·i, porque a base continua sendo o capital inicial.", "Após t períodos iguais, o juro total é a soma de t parcelas C·i.", "Logo J = C·i·t.", "O montante é capital mais juros: M = C + J = C(1 + it)."],
        symbols: [["C", "capital inicial"], ["i", "taxa por período em forma decimal"], ["t", "quantidade de períodos compatíveis com a taxa"], ["J", "juros"], ["M", "montante final"]],
        conditions: "Taxa e tempo devem usar a mesma unidade, como mês com taxa mensal.",
        example: "R$ 1.000 a 2% ao mês por 3 meses: J = 1000×0,02×3 = R$ 60; M = R$ 1.060.",
        warning: "Não use i = 2 para 2%; converta para 0,02."
      }
    ],
    "mat-juros-compostos": [
      {
        name: "Juros compostos",
        equation: "M = C(1 + i)ᵗ",
        origin: "Modelos de capitalização cresceram junto com práticas de crédito, comércio e matemática financeira. O diferencial é atualizar a base após cada período.",
        why: "Representa crescimento multiplicativo, comum em investimentos, dívidas e populações idealizadas.",
        derivation: ["No primeiro período, M₁ = C(1+i).", "No segundo, a taxa incide sobre M₁: M₂ = C(1+i)(1+i) = C(1+i)².", "Repetindo a regra t vezes, o fator (1+i) aparece t vezes.", "Assim, M = C(1+i)ᵗ."],
        symbols: [["C", "capital inicial"], ["i", "taxa por período em decimal"], ["t", "número de períodos"], ["M", "montante após t períodos"]],
        conditions: "A taxa deve ser constante por período; tempo e taxa precisam estar na mesma unidade.",
        example: "R$ 1.000 a 10% por 2 períodos: M = 1000×1,1² = R$ 1.210.",
        warning: "Dois aumentos de 10% são 21% no total, não 20%, pois o segundo incide sobre o valor atualizado."
      }
    ],
    "fis-mru-mruv": [
      {
        name: "Velocidade média",
        equation: "vₘ = Δs/Δt",
        origin: "A necessidade de descrever movimento e comparar deslocamentos ao longo do tempo acompanha a astronomia, a navegação e a mecânica. A Física moderna tornou essas descrições quantitativas e padronizadas.",
        why: "Indica quanto o deslocamento varia por unidade de tempo.",
        derivation: ["Escolha um intervalo de observação.", "Calcule a variação da posição: Δs = s final − s inicial.", "Calcule o intervalo: Δt = t final − t inicial.", "A razão entre deslocamento e tempo define velocidade média no intervalo."],
        symbols: [["Δs", "deslocamento"], ["Δt", "intervalo de tempo"], ["vₘ", "velocidade média"]],
        conditions: "Δt deve ser diferente de zero. Deslocamento não é sempre igual à distância percorrida.",
        example: "Um ciclista desloca-se 120 m em 20 s: vₘ = 6 m/s.",
        warning: "Se o corpo volta ao ponto de partida, o deslocamento total pode ser zero mesmo que a distância percorrida seja grande."
      },
      {
        name: "Equação horária do MRU",
        equation: "s = s₀ + vt",
        origin: "É consequência da definição de velocidade constante: deslocamentos iguais ocorrem em intervalos de tempo iguais.",
        why: "Permite prever a posição de um corpo em movimento retilíneo com velocidade constante.",
        derivation: ["No MRU, v = Δs/Δt permanece constante.", "Multiplique por Δt: Δs = vt.", "Como Δs = s − s₀, então s − s₀ = vt.", "Isolando s, obtemos s = s₀ + vt."],
        symbols: [["s", "posição no instante t"], ["s₀", "posição inicial"], ["v", "velocidade constante"], ["t", "tempo contado a partir do início"]],
        conditions: "Trajetória retilínea, velocidade constante e referencial definido.",
        example: "s₀ = 10 m; v = 3 m/s; t = 4 s: s = 10 + 12 = 22 m.",
        warning: "O sinal de v indica o sentido no eixo escolhido."
      },
      {
        name: "Equação da velocidade no MRUV",
        equation: "v = v₀ + at",
        origin: "A equação resume a definição de aceleração constante, consolidada no estudo quantitativo do movimento.",
        why: "Determina a velocidade depois de certo intervalo quando a aceleração permanece constante.",
        derivation: ["A aceleração média é a = Δv/Δt.", "No MRUV, a é constante e Δv = v − v₀.", "Multiplique: v − v₀ = at.", "Isole v: v = v₀ + at."],
        symbols: [["v", "velocidade final"], ["v₀", "velocidade inicial"], ["a", "aceleração constante"], ["t", "intervalo de tempo"]],
        conditions: "A aceleração deve ser constante no intervalo.",
        example: "v₀ = 4 m/s, a = 3 m/s² e t = 2 s: v = 10 m/s.",
        warning: "A aceleração pode ser negativa, dependendo do eixo e do sentido do movimento."
      },
      {
        name: "Equação de Torricelli",
        equation: "v² = v₀² + 2aΔs",
        origin: "É uma forma de relacionar velocidade e deslocamento sem utilizar o tempo, a partir das equações do movimento com aceleração constante.",
        why: "É útil quando a questão fornece distância e aceleração, mas não informa o tempo.",
        derivation: ["Parta de v = v₀ + at e de Δs = v₀t + at²/2.", "Isole t na primeira: t = (v − v₀)/a.", "Substitua essa expressão na equação do deslocamento.", "Organize os termos e obtenha v² − v₀² = 2aΔs."],
        symbols: [["v", "velocidade final"], ["v₀", "velocidade inicial"], ["a", "aceleração constante"], ["Δs", "deslocamento"]],
        conditions: "Movimento retilíneo com aceleração constante.",
        example: "Repouso, a = 2 m/s² e deslocamento 9 m: v² = 36; v = 6 m/s se o sentido positivo for mantido.",
        warning: "A equação fornece v²; escolha a raiz e o sinal de acordo com o sentido físico."
      }
    ],
    "fis-newton": [
      {
        name: "Segunda Lei de Newton",
        equation: "ΣF = m · a",
        origin: "A formulação de Newton no século XVII sintetizou estudos anteriores sobre movimento, especialmente contribuições de Galileu e outros pesquisadores. Em termos mais gerais, a lei relaciona força resultante à variação da quantidade de movimento; para massa constante, resulta em ΣF = ma.",
        why: "Permite explicar como a interação de forças altera o movimento de um corpo.",
        derivation: ["Defina o momento linear como p = mv.", "A forma geral da segunda lei relaciona força resultante à taxa de variação do momento: ΣF = Δp/Δt.", "Se a massa é constante, Δp/Δt = m·Δv/Δt.", "Como Δv/Δt é aceleração, temos ΣF = ma."],
        symbols: [["ΣF", "soma vetorial das forças externas"], ["m", "massa inercial"], ["a", "aceleração do corpo"]],
        conditions: "A forma ΣF = ma é usada em mecânica clássica para referenciais inerciais e massa constante.",
        example: "Massa 5 kg e resultante 15 N: a = 15/5 = 3 m/s².",
        warning: "Use a força resultante, não uma força isolada; represente corretamente direção e sentido."
      },
      {
        name: "Peso próximo à superfície da Terra",
        equation: "P = m · g",
        origin: "A expressão resulta da lei da gravitação universal aplicada próximo à superfície terrestre, onde a aceleração gravitacional pode ser aproximada como constante em pequenas variações de altitude.",
        why: "Calcula a força gravitacional exercida pela Terra sobre um corpo.",
        derivation: ["A gravitação universal descreve F = G Mₜ m/r².", "Perto da superfície, Mₜ e r são praticamente constantes para o problema.", "Agrupe G Mₜ/r² na grandeza g.", "Assim P = mg, com P dirigido para o centro da Terra."],
        symbols: [["P", "módulo da força peso, em newtons"], ["m", "massa em kg"], ["g", "aceleração gravitacional local, em m/s²"]],
        conditions: "Use o valor local de g quando fornecido; 9,8 m/s² ou 10 m/s² são aproximações didáticas comuns.",
        example: "Massa de 6 kg e g = 10 m/s²: P = 60 N.",
        warning: "Massa é propriedade do corpo; peso é força e pode variar com o campo gravitacional."
      }
    ],
    "fis-trabalho-energia": [
      {
        name: "Trabalho de uma força constante",
        equation: "W = F · d · cos θ",
        origin: "O conceito de trabalho foi desenvolvido na mecânica para quantificar a transferência de energia por forças durante deslocamentos. A formulação usa o componente da força na direção do deslocamento.",
        why: "Mede a energia transferida por uma força ao longo de um deslocamento.",
        derivation: ["Decomponha a força em componente paralela e perpendicular ao deslocamento.", "A componente paralela vale F cos θ.", "Somente a componente paralela realiza trabalho no deslocamento d.", "Multiplique: W = (F cos θ)d."],
        symbols: [["W", "trabalho em joules"], ["F", "módulo da força"], ["d", "deslocamento"], ["θ", "ângulo entre força e deslocamento"]],
        conditions: "Força constante ao longo do deslocamento. Para força variável, é necessário somar/integrar contribuições.",
        example: "F = 10 N, d = 3 m e força paralela (θ = 0°): W = 30 J.",
        warning: "Força perpendicular ao deslocamento realiza trabalho nulo; força contrária pode realizar trabalho negativo."
      },
      {
        name: "Energia cinética",
        equation: "Eₖ = ½mv²",
        origin: "A energia cinética foi consolidada no desenvolvimento da mecânica e da ideia de trabalho. Sua expressão pode ser obtida pelo teorema trabalho–energia para movimento translacional.",
        why: "Quantifica a energia associada ao movimento de um corpo.",
        derivation: ["Para força resultante constante e paralela ao deslocamento, W = Fd.", "Pela segunda lei, F = ma; logo W = mad.", "Use v² − v₀² = 2ad, então ad = (v² − v₀²)/2.", "Substituindo: W = ½m(v² − v₀²).", "Como o trabalho resultante é a variação da energia cinética, identifica-se Eₖ = ½mv²."],
        symbols: [["m", "massa em kg"], ["v", "módulo da velocidade em m/s"], ["Eₖ", "energia cinética em joules"]],
        conditions: "Expressão clássica para movimento translacional em velocidades muito menores que a da luz.",
        example: "Massa 2 kg a 3 m/s: Eₖ = ½×2×9 = 9 J.",
        warning: "Dobrar a velocidade quadruplica a energia cinética, pois a velocidade aparece ao quadrado."
      }
    ],
    "fis-fluidos": [
      {
        name: "Pressão",
        equation: "p = F⊥/A",
        origin: "A pressão foi formalizada no estudo de fluidos, bombas, atmosferas e máquinas hidráulicas. Ela descreve força normal distribuída por área.",
        why: "Explica por que a mesma força pode produzir efeitos diferentes em áreas de contato diferentes.",
        derivation: ["Considere uma força perpendicular distribuída sobre uma superfície.", "Compare a intensidade dessa força com a área sobre a qual atua.", "A pressão é definida como força normal por área: p = F⊥/A."],
        symbols: [["p", "pressão, em pascal"], ["F⊥", "componente perpendicular da força, em newtons"], ["A", "área, em m²"]],
        conditions: "Para distribuição uniforme; em situações gerais pode haver pressão variável.",
        example: "Força de 100 N em área de 0,5 m²: p = 200 Pa.",
        warning: "Área menor aumenta a pressão quando a força é mantida."
      },
      {
        name: "Pressão hidrostática",
        equation: "p = ρgh",
        origin: "A relação resulta do equilíbrio de uma coluna de fluido sob gravidade e dos estudos clássicos de hidrostática.",
        why: "Calcula a variação da pressão com a profundidade em um fluido em repouso.",
        derivation: ["Considere uma coluna de fluido com área A e altura h.", "O volume é Ah e a massa é ρAh.", "O peso da coluna é ρAhg.", "A pressão adicional sobre a área é força/área: ρAhg/A = ρgh."],
        symbols: [["ρ", "densidade do fluido"], ["g", "aceleração gravitacional"], ["h", "profundidade em relação à superfície"]],
        conditions: "Fluido em repouso, densidade aproximadamente constante e pressão relativa à superfície. Para pressão absoluta, some a pressão externa.",
        example: "Água com ρ = 1000 kg/m³, g = 10 m/s² e h = 2 m: p = 20.000 Pa.",
        warning: "A pressão hidrostática depende da profundidade, densidade e gravidade, não do formato do recipiente."
      }
    ],
    "fis-calorimetria": [
      {
        name: "Calor sensível",
        equation: "Q = m · c · ΔT",
        origin: "A calorimetria desenvolveu-se com experimentos de aquecimento, resfriamento e máquinas térmicas. O calor específico é definido experimentalmente como a energia necessária por unidade de massa e por variação de temperatura.",
        why: "Calcula a energia transferida quando a temperatura muda sem mudança de fase.",
        derivation: ["Defina o calor específico c como energia transferida por massa e por variação de temperatura.", "Escreva c = Q/(mΔT).", "Reorganize para Q = mcΔT."],
        symbols: [["Q", "calor transferido em joules"], ["m", "massa"], ["c", "calor específico"], ["ΔT", "variação da temperatura"]],
        conditions: "O calor específico deve ser aproximadamente constante no intervalo; não use para mudança de fase sem considerar calor latente.",
        example: "0,5 kg de água, c = 4200 J/(kg·°C), aquecida 10 °C: Q = 21.000 J.",
        warning: "ΔT = Tfinal − Tinicial. Se o corpo esfria, Q pode ser negativo segundo a convenção adotada."
      }
    ],
    "fis-ondas": [
      {
        name: "Velocidade de propagação de uma onda",
        equation: "v = λf = λ/T",
        origin: "A relação entre velocidade, comprimento de onda e frequência decorre da descrição periódica da propagação. Ondas foram estudadas em acústica, luz, cordas vibrantes e fenômenos naturais.",
        why: "Relaciona a distância entre repetições da onda ao número de oscilações por segundo.",
        derivation: ["Em um período T, a perturbação avança um comprimento de onda λ.", "Velocidade é distância por tempo: v = λ/T.", "Como frequência f = 1/T, substitua e obtenha v = λf."],
        symbols: [["v", "velocidade de propagação"], ["λ", "comprimento de onda"], ["f", "frequência em hertz"], ["T", "período em segundos"]],
        conditions: "A velocidade depende do meio; frequência é determinada pela fonte e permanece na passagem entre meios em regime estacionário.",
        example: "λ = 2 m e f = 5 Hz: v = 10 m/s.",
        warning: "Não confunda frequência com velocidade; uma mesma frequência pode propagar-se com velocidades diferentes em meios diferentes."
      }
    ],
    "fis-corrente": [
      {
        name: "Lei de Ohm",
        equation: "V = R · I",
        origin: "Georg Simon Ohm demonstrou experimentalmente, no século XIX, uma relação de proporcionalidade entre corrente e tensão em condutores sob condições específicas. É uma lei empírica, não uma identidade válida para todo material.",
        why: "Relaciona diferença de potencial, corrente elétrica e resistência em elementos ôhmicos.",
        derivation: ["Experimentos em certos condutores mostram I proporcional a V quando as condições físicas são mantidas.", "A constante de proporcionalidade inversa é chamada resistência R.", "Logo I = V/R; reorganizando, V = RI."],
        symbols: [["V", "diferença de potencial em volts"], ["R", "resistência em ohms"], ["I", "corrente em ampères"]],
        conditions: "A relação é válida para elementos ôhmicos no intervalo em que R permanece aproximadamente constante; temperatura e outras condições podem alterar a resistência.",
        example: "R = 6 Ω e I = 2 A: V = 12 V.",
        warning: "Nem todo componente tem curva V-I linear; lâmpadas incandescentes e diodos são exemplos de comportamentos não ôhmicos."
      },
      {
        name: "Potência elétrica",
        equation: "P = V · I",
        origin: "A expressão combina a definição física de potência como energia por tempo com as definições de tensão e corrente elétrica.",
        why: "Indica a taxa de transferência ou transformação de energia elétrica.",
        derivation: ["Tensão é energia por carga: V = E/Q.", "Corrente é carga por tempo: I = Q/t.", "Multiplicando: VI = (E/Q)(Q/t) = E/t.", "Como potência P = E/t, resulta P = VI."],
        symbols: [["P", "potência em watts"], ["V", "tensão em volts"], ["I", "corrente em ampères"]],
        conditions: "Para corrente contínua ou valores adequados em circuitos; em corrente alternada, potência média pode exigir fator de potência.",
        example: "Aparelho ligado a 120 V e corrente 2 A: P = 240 W.",
        warning: "Energia consumida depende também do tempo: E = P·t para potência constante."
      }
    ],
    "qui-mol": [
      {
        name: "Quantidade de matéria a partir da massa",
        equation: "n = m/M",
        origin: "O conceito de mol foi desenvolvido para ligar massas macroscópicas a quantidades de átomos e moléculas. Hoje, o SI define exatamente um mol como 6,02214076 × 10²³ entidades especificadas.",
        why: "Átomos e moléculas são muito pequenos para serem contados um a um em uma amostra; o mol permite trabalhar com quantidades proporcionais à massa.",
        derivation: ["A massa molar M é definida como massa por quantidade de matéria: M = m/n.", "Isole n: n = m/M.", "A unidade confirma o resultado: g ÷ (g/mol) = mol."],
        symbols: [["n", "quantidade de matéria em mol"], ["m", "massa da amostra"], ["M", "massa molar da substância"]],
        conditions: "As unidades de massa e massa molar precisam ser compatíveis; por exemplo, g e g/mol.",
        example: "36 g de água com M = 18 g/mol: n = 36/18 = 2 mol.",
        warning: "O mol conta entidades especificadas; indique se são átomos, moléculas, íons ou unidades fórmula."
      },
      {
        name: "Número de entidades",
        equation: "N = n · Nₐ",
        origin: "A constante de Avogadro recebeu seu nome em homenagem a Amedeo Avogadro, mas sua determinação envolveu muitos trabalhos científicos. Desde 20 de maio de 2019, seu valor numérico no SI é exato: 6,02214076 × 10²³ mol⁻¹.",
        why: "Conecta quantidade de matéria em mol ao número de partículas.",
        derivation: ["A constante Nₐ expressa quantas entidades correspondem a um mol.", "Se há n mol, existem n grupos de Nₐ entidades.", "Multiplicando, N = nNₐ."],
        symbols: [["N", "número de entidades"], ["n", "quantidade de matéria"], ["Nₐ", "constante de Avogadro, em mol⁻¹"]],
        conditions: "É necessário especificar a entidade contada.",
        example: "0,5 mol contém 0,5 × 6,02214076×10²³ = 3,01107038×10²³ entidades.",
        warning: "Não confunda o número de moléculas com o número total de átomos presentes nessas moléculas."
      }
    ],
    "qui-solucoes": [
      {
        name: "Concentração em quantidade de matéria (molaridade)",
        equation: "C = n/V",
        origin: "A concentração molar organiza a composição de soluções de forma útil para reações químicas, laboratórios e preparação de reagentes.",
        why: "Informa quantos mols de soluto existem em cada litro de solução.",
        derivation: ["Concentração é uma razão entre quantidade de soluto e volume de solução.", "Escolhendo quantidade em mol e volume em litros, define-se C = n/V.", "A unidade é mol/L."],
        symbols: [["C", "concentração molar em mol/L"], ["n", "mol de soluto"], ["V", "volume final da solução, em litros"]],
        conditions: "Use o volume total da solução, não apenas o volume do solvente. Converta mL para L.",
        example: "0,2 mol em 0,5 L: C = 0,4 mol/L.",
        warning: "Molaridade não é a mesma coisa que molalidade, que usa massa do solvente."
      },
      {
        name: "Diluição",
        equation: "C₁V₁ = C₂V₂",
        origin: "É consequência da conservação da quantidade de soluto durante uma diluição ideal: adiciona-se solvente, mas não se acrescenta nem se retira soluto.",
        why: "Calcula o volume de solução concentrada necessário para preparar uma solução mais diluída.",
        derivation: ["Antes da diluição, a quantidade de soluto é n₁ = C₁V₁.", "Depois, se todo o soluto permanece na solução, n₂ = C₂V₂.", "Como n₁ = n₂, temos C₁V₁ = C₂V₂."],
        symbols: [["C₁,V₁", "concentração e volume iniciais"], ["C₂,V₂", "concentração e volume finais"]],
        conditions: "Sem perda de soluto, reação química ou mudança que altere a quantidade considerada; use unidades de volume compatíveis.",
        example: "Para preparar 100 mL de 0,5 mol/L a partir de 2 mol/L: V₁ = (0,5×100)/2 = 25 mL.",
        warning: "Ao adicionar solvente, o volume final muda; o soluto permanece, por isso a concentração diminui."
      }
    ],
    "qui-equilibrio": [
      {
        name: "pH",
        equation: "pH = −log₁₀[H₃O⁺]",
        origin: "A escala de pH foi introduzida por Søren P. L. Sørensen em 1909 para expressar de modo prático a acidez de soluções, que pode variar em muitas ordens de grandeza.",
        why: "Transforma concentrações muito pequenas de íons hidrônio em uma escala logarítmica mais fácil de comparar.",
        derivation: ["A concentração de H₃O⁺ pode assumir valores muito pequenos.", "O logaritmo de base 10 transforma potências de dez em números mais manejáveis.", "Define-se pH como o oposto desse logaritmo para que maior concentração corresponda a menor pH."],
        symbols: [["[H₃O⁺]", "concentração molar de íons hidrônio"], ["log₁₀", "logaritmo na base 10"], ["pH", "medida logarítmica de acidez"]],
        conditions: "A definição rigorosa usa atividade; em soluções diluídas, a concentração é uma aproximação didática. A classificação pH 7 como neutro depende da temperatura e do contexto.",
        example: "[H₃O⁺] = 10⁻³ mol/L: pH = −(−3) = 3.",
        warning: "Uma unidade de pH representa fator dez na concentração, não uma diferença linear."
      }
    ],
    "geo-cartografia": [
      {
        name: "Escala numérica",
        equation: "E = distância no mapa / distância real",
        origin: "Escalas surgiram da necessidade de representar territórios extensos em superfícies menores sem perder a relação entre medidas. Cartografia matemática se desenvolveu junto com navegação, administração e ciência geográfica.",
        why: "Permite converter medidas do mapa em distâncias correspondentes no terreno.",
        derivation: ["Converta a distância do mapa e a real para a mesma unidade.", "Divida a medida no mapa pela medida real.", "Em uma escala 1:n, uma unidade no mapa corresponde a n unidades no terreno."],
        symbols: [["E", "escala, razão sem unidade"], ["1:n", "representação numérica da redução"]],
        conditions: "As duas distâncias precisam estar na mesma unidade antes da divisão.",
        example: "Escala 1:100.000: 2 cm no mapa representam 200.000 cm = 2 km.",
        warning: "Escala maior significa mais detalhe e menor área representada; não confunda tamanho do denominador com tamanho da escala."
      },
      {
        name: "Fusos horários como aproximação",
        equation: "360° ÷ 24 h = 15° por hora",
        origin: "A padronização dos fusos ganhou importância com ferrovias e comunicações no século XIX. A relação de 15 graus por hora vem da rotação da Terra, não de uma divisão política exata em todos os lugares.",
        why: "Ajuda a estimar diferenças de horário entre longitudes.",
        derivation: ["A Terra completa aproximadamente 360° de rotação em 24 horas.", "Divida 360 por 24.", "Cada hora corresponde a aproximadamente 15° de longitude."],
        symbols: [["360°", "circunferência angular da Terra"], ["24 h", "duração aproximada de uma rotação"], ["15°", "diferença de longitude por hora"]],
        conditions: "É uma regra teórica. Fusos civis reais podem acompanhar fronteiras, decisões políticas e horário de verão.",
        example: "Duas localidades separadas por 30° de longitude têm diferença teórica de 2 horas.",
        warning: "Não calcule o horário civil apenas pela longitude quando o mapa apresentar limites oficiais de fusos."
      }
    ]
  };

  const moduleKey = (subjectId, moduleTitle) => subjectId + "|" + moduleTitle;

  Object.assign(moduleGuides, {
    "portugues|Estudos de texto": {
      what: "Analise como textos são organizados, para quem são produzidos e quais recursos constroem seus sentidos.",
      why: "O estudo do texto ganhou importância quando a linguagem passou a ser analisada não só como frases isoladas, mas como prática social, interação e produção de sentido.",
      how: "Leia gênero, suporte, propósito, interlocutores e contexto; depois examine tipologia, coesão, coerência, intertextualidade e efeitos de linguagem.",
      focus: ["modalidades e tipologias", "gêneros e funções", "figuras e sentidos", "coesão, coerência e intertextualidade"]
    },
    "portugues|Estudos gramaticais": {
      what: "Entenda como palavras, termos e orações se organizam e como suas escolhas produzem sentidos e adequação.",
      why: "A gramática sistematiza padrões observados na língua. A tradição normativa seleciona convenções para usos formais, mas a língua real é dinâmica e variável.",
      how: "Identifique a unidade analisada (palavra, termo, oração ou período); observe sua função no contexto e só então aplique a regra.",
      focus: ["classes e formação de palavras", "sintaxe e relações entre orações", "concordância e regência", "crase, colocação e pontuação"]
    },
    "portugues|Variação linguística": {
      what: "Estude as diferentes maneiras legítimas pelas quais grupos e indivíduos usam a língua.",
      why: "As línguas mudam no tempo e variam entre regiões, grupos e situações. A sociolinguística tornou essas variações objeto sistemático de pesquisa.",
      how: "Observe quem fala, onde, quando e com quem; identifique a marca linguística e explique sua função sem hierarquizar variedades.",
      focus: ["variação regional", "variação social", "registro e situação", "mudança histórica"]
    },
    "literatura|Panorama histórico-literário": {
      what: "Relacione obras e movimentos a contextos históricos, mas analise também linguagem, forma e escolhas estéticas de cada autor.",
      why: "A periodização literária organiza tendências e debates. Ela ajuda a perceber transformações culturais, mas não determina mecanicamente cada obra.",
      how: "Para cada período, estude contexto, temas, formas, autores e rupturas; depois confirme as características na leitura das obras.",
      focus: ["literatura colonial", "século XIX", "Modernismo e Romance de 30", "Geração de 1945 e contemporaneidade"]
    },
    "literatura|Obras indicadas no Anexo III": {
      what: "Leia integralmente as obras indicadas e desenvolva repertório sobre narrador, personagens, espaço, conflitos, linguagem e contexto.",
      why: "A prova pode partir de fragmentos e cobrar o efeito de sentido, a relação entre personagens e o conhecimento da obra como conjunto.",
      how: "Mantenha um diário de leitura com personagens, conflitos, mudanças, símbolos e passagens-chave; diferencie resumo de interpretação.",
      focus: ["quem narra e de qual perspectiva", "conflitos e relações", "linguagem e imagens", "contexto social, cultural e histórico"]
    },
    "redacao|Construção do texto": {
      what: "Aprenda a transformar uma proposta em tese, argumentos, parágrafos articulados e conclusão coerente.",
      why: "A escrita argumentativa se desenvolveu em práticas de retórica, debate e participação pública; a redação escolar adapta essas competências a uma situação de avaliação.",
      how: "Interprete o comando, formule uma tese, selecione argumentos, desenvolva cada eixo e revise o texto segundo o gênero solicitado.",
      focus: ["tema e tese", "introdução e desenvolvimento", "coesão e coerência", "conclusão e reescrita"]
    },
    "redacao|Critérios da UNEB": {
      what: "Transforme os critérios do barema em perguntas de revisão que ajudem a melhorar o texto.",
      why: "Uma rubrica torna explícito o que será avaliado e ajuda o estudante a distribuir atenção entre escrita formal, tema, argumentos e conclusão.",
      how: "Faça uma revisão separada para cada critério; não confunda uma boa ideia com um texto bem organizado ou uma conclusão com uma proposta vaga.",
      focus: ["escrita formal", "atendimento ao tema", "seleção e organização de argumentos", "conclusão coerente"]
    },
    "ingles|Compreensão de textos": {
      what: "Treine a leitura global, a busca de informações e a inferência de sentidos em textos verbais e não verbais.",
      why: "A compreensão leitora exige estratégias porque o leitor não precisa conhecer cada palavra para reconstruir a mensagem.",
      how: "Observe título, gênero, imagem, palavras-chave, conectores, pronomes e objetivo comunicativo.",
      focus: ["main idea", "skimming e scanning", "context clues", "inferência e referência"]
    },
    "ingles|Conhecimentos linguísticos": {
      what: "Estude estruturas gramaticais como ferramentas para interpretar as relações dentro do texto.",
      why: "A gramática descreve padrões de formação e combinação da língua. Seu valor na prova está em explicar o sentido das frases e não em decorar nomenclaturas isoladas.",
      how: "Analise a estrutura no período, observe tempo, referência, quantidade, negação e relação lógica.",
      focus: ["classes de palavras", "tempos e modos verbais", "voz e discurso", "conectores e formação de palavras"]
    },
    "espanhol|Compreensão e interpretação": {
      what: "Use contexto, gênero e pistas lexicais para compreender textos de diferentes países hispanofalantes.",
      why: "A leitura em língua estrangeira mobiliza estratégias de inferência e reconhecimento de propósito, não apenas tradução literal.",
      how: "Identifique o tema, os participantes, as informações explícitas, os conectores e os sentidos figurados.",
      focus: ["ideia central", "informação específica", "inferência", "variedades e contexto"]
    },
    "espanhol|Conhecimentos linguísticos": {
      what: "Observe como substantivos, determinantes, pronomes, verbos e conectores organizam a frase.",
      why: "As formas gramaticais marcam relações de gênero, número, referência, tempo, modo e ligação entre ideias.",
      how: "Leia a frase inteira, localize o núcleo e verifique a função de cada elemento; atenção especial a falsos cognatos.",
      focus: ["nomes e determinantes", "pronomes", "verbos e perífrases", "orações e semântica"]
    },
    "frances|Compreensão de textos": {
      what: "Interprete a ideia principal e informações específicas em textos franceses, apoiando-se no contexto e na organização do discurso.",
      why: "A compreensão leitora depende de reconhecer a finalidade e as relações entre partes, mesmo quando há vocabulário desconhecido.",
      how: "Leia título e estrutura; identifique verbos, negações, conectores e referentes; confirme cada conclusão no trecho.",
      focus: ["tema e propósito", "informação explícita", "inferência contextual", "texto verbal e visual"]
    },
    "frances|Conhecimentos linguísticos": {
      what: "Compreenda como determinantes, pronomes, preposições, tempos verbais e formas de frase constroem sentido.",
      why: "As estruturas gramaticais permitem localizar participantes, tempo, negação, comparação e relações entre orações.",
      how: "Localize verbo e sujeito, observe determinantes e pronomes, reconheça negação e conectores e então interprete a frase.",
      focus: ["grupo nominal", "pronomes e preposições", "tempos verbais", "frases afirmativas, negativas e interrogativas"]
    }
  });

  const moduleTitles = {};
  for (const subject of D.subjects) {
    for (const module of subject.modules) {
      const guide = moduleGuides[moduleKey(subject.id, module.title)];
      moduleTitles[moduleKey(subject.id, module.title)] = guide || null;
    }
  }

  formulas["mat-combinatoria"] = formulas["mat-probabilidade"].filter(item => item.name === "Combinação sem repetição");
  formulas["mat-funcao-exponencial"] = [
    {
      name: "Crescimento exponencial e fator multiplicativo",
      equation: "Q(t) = Q₀ · aᵗ",
      origin: "Modelos exponenciais surgem quando a variação em cada intervalo é proporcional à quantidade existente. Foram aplicados a juros, populações idealizadas, decaimento e crescimento de processos.",
      why: "Representa situações em que a mesma taxa percentual atua repetidamente sobre o valor atualizado.",
      derivation: ["Se a quantidade cresce por um fator a em cada período, após um período Q₁ = Q₀a.", "Após dois períodos Q₂ = Q₀a².", "Após t períodos, o fator a é aplicado t vezes: Q(t) = Q₀aᵗ."],
      symbols: [["Q₀", "valor inicial"], ["a", "fator multiplicativo por período"], ["t", "número de períodos"], ["Q(t)", "quantidade após t períodos"]],
      conditions: "O fator multiplicativo deve permanecer constante. Para crescimento, a > 1; para decaimento entre 0 e 1.",
      example: "Uma população idealizada de 100 cresce 5% por período: após 2 períodos, Q = 100×1,05² = 110,25.",
      warning: "Crescimento exponencial não é crescimento por uma quantidade fixa; é por uma proporção do valor atual."
    }
  ];
  formulas["mat-trigonometria"] = [
    {
      name: "Razões trigonométricas no triângulo retângulo",
      equation: "sen θ = cateto oposto/hipotenusa; cos θ = cateto adjacente/hipotenusa; tg θ = oposto/adjacente",
      origin: "A trigonometria foi desenvolvida em diferentes tradições matemáticas para estudar astronomia, navegação, construção e medição indireta. As razões no triângulo retângulo dependem da semelhança de triângulos.",
      why: "Permite relacionar ângulos e comprimentos, calculando alturas, distâncias e componentes de vetores.",
      derivation: ["Fixe um ângulo agudo θ em triângulos retângulos semelhantes.", "Pela semelhança, as razões entre lados correspondentes permanecem iguais.", "Definem-se seno, cosseno e tangente como razões entre lados associadas a θ.", "Como as razões não dependem do tamanho do triângulo, podem ser usadas para qualquer triângulo retângulo com o mesmo ângulo."],
      symbols: [["θ", "ângulo agudo de referência"], ["sen", "seno"], ["cos", "cosseno"], ["tg", "tangente"]],
      conditions: "As razões apresentadas são definidas para triângulos retângulos; a trigonometria se estende ao círculo trigonométrico.",
      example: "Em um triângulo 3–4–5, para o ângulo oposto ao lado 3: sen θ = 3/5 e cos θ = 4/5.",
      warning: "Identifique o ângulo antes de nomear cateto oposto e adjacente: eles mudam conforme o ângulo escolhido."
    }
  ];
  formulas["mat-geometria-espacial"] = [
    {
      name: "Volume de prisma e cilindro",
      equation: "V = Aᵦ · h",
      origin: "A relação entre volume, área da base e altura formaliza a ideia de empilhar camadas iguais. A geometria dos sólidos foi desenvolvida em práticas de construção e medição e em demonstrações clássicas.",
      why: "Calcula o espaço ocupado por sólidos com seção transversal constante ao longo da altura.",
      derivation: ["Imagine o sólido dividido em camadas muito finas paralelas à base.", "Se cada camada tem área Aᵦ, somar as camadas ao longo de h produz volume Aᵦ vezes h.", "Para um prisma e um cilindro retos, a seção paralela à base permanece igual, resultando em V = Aᵦh."],
      symbols: [["Aᵦ", "área da base"], ["h", "altura perpendicular entre as bases"], ["V", "volume"]],
      conditions: "Use a área correta da base e a altura perpendicular.",
      example: "Prisma com base 12 cm² e altura 5 cm: V = 60 cm³.",
      warning: "Não confunda altura inclinada com altura perpendicular."
    },
    {
      name: "Volume de pirâmide e cone",
      equation: "V = (Aᵦ · h)/3",
      origin: "A relação foi estudada na geometria grega antiga, associada a métodos de exaustão. Arquimedes demonstrou relações importantes entre volumes de sólidos por métodos geométricos.",
      why: "Calcula o volume de sólidos que afunilam de uma base até um vértice.",
      derivation: ["Para uma pirâmide, seções paralelas à base diminuem de área conforme a distância ao vértice.", "Ao somar essas seções, o volume total corresponde a um terço do prisma de mesma base e altura.", "O cone segue o mesmo princípio geométrico, com base circular."],
      symbols: [["Aᵦ", "área da base"], ["h", "altura perpendicular"], ["V", "volume"]],
      conditions: "Aplica-se a pirâmides e cones com base plana e vértice; h é a altura perpendicular.",
      example: "Pirâmide com base 30 cm² e altura 9 cm: V = 30×9/3 = 90 cm³.",
      warning: "O fator 1/3 é essencial; não use a fórmula de prisma."
    }
  ];
  formulas["fis-circular"] = [
    {
      name: "Velocidade linear no movimento circular uniforme",
      equation: "v = 2πr/T = 2πrf",
      origin: "A fórmula combina a definição de velocidade com o comprimento da circunferência e o período do movimento.",
      why: "Relaciona a rapidez tangencial de um objeto em órbita circular ao raio e à frequência de voltas.",
      derivation: ["Uma volta completa percorre o comprimento da circunferência: 2πr.", "O tempo para uma volta é o período T.", "Velocidade é distância por tempo: v = 2πr/T.", "Como f = 1/T, também v = 2πrf."],
      symbols: [["r", "raio da trajetória"], ["T", "período de uma volta"], ["f", "frequência de voltas"], ["v", "módulo da velocidade tangencial"]],
      conditions: "Movimento circular uniforme, com raio constante e rapidez constante.",
      example: "r = 2 m e T = 4 s: v = 2π×2/4 = π m/s.",
      warning: "A velocidade tangencial muda de direção mesmo quando seu módulo é constante."
    },
    {
      name: "Aceleração centrípeta",
      equation: "a꜀ = v²/r",
      origin: "É consequência geométrica da mudança contínua da direção do vetor velocidade em um movimento circular.",
      why: "Explica por que é necessária uma aceleração dirigida ao centro para manter o corpo em trajetória circular.",
      derivation: ["Em dois instantes próximos, os vetores velocidade têm módulos iguais, mas direções ligeiramente diferentes.", "A geometria dos vetores mostra que a variação relativa da velocidade acompanha a variação angular.", "No limite de intervalo muito pequeno, a razão entre variação de velocidade e tempo resulta em v²/r, dirigida para o centro."],
      symbols: [["v", "rapidez tangencial"], ["r", "raio da trajetória"], ["a꜀", "aceleração centrípeta"]],
      conditions: "Para trajetória circular; em MCU o módulo é constante, mas a direção da aceleração aponta para o centro.",
      example: "v = 10 m/s e r = 5 m: a꜀ = 100/5 = 20 m/s².",
      warning: "Centrípeta significa direção para o centro; não é uma força extra, mas a resultante radial das forças."
    }
  ];
  formulas["fis-gravitacao"] = [
    {
      name: "Lei da gravitação universal",
      equation: "F = G · (m₁m₂/r²)",
      origin: "Newton publicou a lei no século XVII, conectando a queda dos corpos na Terra aos movimentos orbitais. A formulação reuniu resultados anteriores de astronomia e mecânica.",
      why: "Modela a atração gravitacional entre dois corpos com massa.",
      derivation: ["Observações astronômicas indicavam uma relação entre força e massas dos corpos.", "A intensidade da interação diminui com o quadrado da distância entre os centros.", "A constante universal G ajusta a proporcionalidade e permite escrever F = Gm₁m₂/r²."],
      symbols: [["G", "constante gravitacional universal"], ["m₁ e m₂", "massas dos corpos"], ["r", "distância entre os centros"], ["F", "módulo da força gravitacional"]],
      conditions: "Modelo clássico para massas tratadas como pontos ou distribuições esfericamente simétricas; não inclui efeitos relativísticos.",
      example: "Ao dobrar a distância entre dois corpos, mantendo as massas, a força cai para um quarto.",
      warning: "A distância é entre centros de massa, e a dependência é 1/r², não 1/r."
    }
  ];
  formulas["fis-coulomb"] = [
    {
      name: "Lei de Coulomb",
      equation: "F = k · |q₁q₂|/r²",
      origin: "Charles-Augustin de Coulomb estabeleceu experimentalmente no século XVIII a relação entre força elétrica e cargas, usando medições com balança de torção.",
      why: "Calcula a intensidade da interação eletrostática entre cargas puntiformes em repouso.",
      derivation: ["Experimentos mostraram que a força aumenta com o produto dos módulos das cargas.", "A força diminui com o quadrado da distância.", "A constante eletrostática k reúne propriedades do meio e do sistema de unidades.", "A direção é a linha que liga as cargas; o sinal define atração ou repulsão."],
      symbols: [["k", "constante eletrostática do meio"], ["q₁ e q₂", "cargas elétricas"], ["r", "distância entre as cargas"], ["F", "módulo da força"]],
      conditions: "A forma simples é para cargas puntiformes em equilíbrio eletrostático, no meio considerado.",
      example: "Se a distância dobra e as cargas permanecem iguais, a força fica 1/4 da inicial.",
      warning: "Cargas de mesmo sinal se repelem; sinais opostos se atraem."
    }
  ];
  formulas["fis-hooke"] = [
    {
      name: "Lei de Hooke",
      equation: "Fₑₗ = −k · x",
      origin: "Robert Hooke estudou a deformação elástica de molas no século XVII. A relação linear é experimental e descreve o comportamento em uma faixa elástica.",
      why: "Modela a força restauradora de uma mola ou elemento elástico dentro de seu limite de proporcionalidade.",
      derivation: ["Deformações pequenas de certas molas produzem força restauradora proporcional ao deslocamento.", "A constante k representa rigidez do sistema.", "O sinal negativo indica que a força aponta em sentido oposto à deformação: F = −kx."],
      symbols: [["k", "constante elástica em N/m"], ["x", "deformação em relação ao equilíbrio"], ["Fₑₗ", "força elástica"]],
      conditions: "Válida dentro do regime elástico linear; grandes deformações podem deixar de seguir a proporção.",
      example: "k = 200 N/m e alongamento 0,05 m: módulo da força = 10 N.",
      warning: "O sinal negativo expressa direção restauradora; se a questão pedir módulo, use |F| = k|x|."
    }
  ];
  formulas["qui-estados"] = [
    {
      name: "Equação dos gases ideais",
      equation: "P · V = n · R · T",
      origin: "A equação reúne relações experimentais estudadas por Boyle, Charles, Gay-Lussac e Avogadro. O modelo cinético-molecular interpreta o comportamento ideal em termos do movimento de partículas.",
      why: "Relaciona pressão, volume, quantidade de gás e temperatura absoluta.",
      derivation: ["Para quantidade fixa e temperatura constante, a pressão é inversamente proporcional ao volume (lei de Boyle).", "A volume fixo, pressão é proporcional à temperatura absoluta.", "O volume também é proporcional à quantidade de matéria em condições comparáveis (lei de Avogadro).", "Combinando as proporcionalidades e introduzindo R, resulta PV = nRT."],
      symbols: [["P", "pressão absoluta"], ["V", "volume"], ["n", "quantidade de matéria"], ["R", "constante universal dos gases"], ["T", "temperatura absoluta em kelvin"]],
      conditions: "Modelo aproximado para gases em condições em que o volume das partículas e as interações intermoleculares são desprezíveis.",
      example: "O uso exige temperatura em kelvin e unidades compatíveis com R escolhido.",
      warning: "Não use Celsius diretamente em PV = nRT; converta para kelvin."
    }
  ];
  formulas["qui-termoquimica"] = [
    {
      name: "Variação de entalpia de uma reação",
      equation: "ΔH = Hprodutos − Hreagentes",
      origin: "A entalpia é uma função de estado usada na termodinâmica para tratar transferências de energia em processos, especialmente a pressão constante.",
      why: "Indica se uma reação absorve ou libera energia na forma de calor em condições de pressão constante.",
      derivation: ["Entalpia é definida como H = U + PV.", "A variação da função entre estados é ΔH = Hfinal − Hinicial.", "Para uma reação, o estado final corresponde aos produtos e o inicial aos reagentes.", "Logo ΔH = Hprodutos − Hreagentes."],
      symbols: [["ΔH", "variação de entalpia"], ["Hprodutos", "entalpia do estado final"], ["Hreagentes", "entalpia do estado inicial"]],
      conditions: "Interpretação usual para processos a pressão constante; valores devem corresponder às mesmas condições de referência.",
      example: "Se produtos têm entalpia menor que reagentes, ΔH < 0 e a reação é exotérmica.",
      warning: "Sinal negativo indica liberação de calor pelo sistema; sinal positivo indica absorção."
    }
  ];
  formulas["bio-mendel"] = [
    {
      name: "Probabilidade de um cruzamento mendeliano simples",
      equation: "P(genótipo) = casos compatíveis / casos equiprováveis",
      origin: "O uso de proporções na genética foi desenvolvido a partir dos cruzamentos experimentais de Gregor Mendel com ervilhas, publicados em 1866, e reinterpretados junto à teoria cromossômica no início do século XX.",
      why: "Permite prever proporções esperadas de genótipos ou fenótipos em um modelo de herança.",
      derivation: ["Identifique os alelos dos progenitores e os gametas que cada um pode formar.", "Combine um gameta de cada progenitor em uma tabela ou árvore de possibilidades.", "Conte as combinações compatíveis com o resultado pedido.", "Divida pelo total de combinações equiprováveis do modelo."],
      symbols: [["A e a", "alelos considerados no modelo"], ["AA, Aa, aa", "genótipos possíveis"], ["P", "probabilidade do resultado"]],
      conditions: "Modelo mendeliano simples, gametas equiprováveis e pressupostos de dominância explicitados. Nem toda característica segue esse modelo.",
      example: "Aa × Aa produz AA, Aa, Aa e aa; a chance de aa é 1/4 = 25%.",
      warning: "Alelo dominante não significa mais comum, melhor ou mais forte; dominância descreve o fenótipo no heterozigoto."
    }
  ];
  formulas["geo-populacao-brasil"] = [
    {
      name: "Densidade demográfica",
      equation: "D = população absoluta / área",
      origin: "A densidade demográfica é uma medida estatística usada em censos, geografia populacional e planejamento territorial.",
      why: "Compara a quantidade de habitantes com a superfície ocupada, permitindo observar concentração espacial.",
      derivation: ["Conte a população residente na área analisada.", "Meça a área territorial correspondente.", "Divida população por área para obter habitantes por unidade de superfície."],
      symbols: [["D", "densidade demográfica"], ["população", "número de habitantes"], ["área", "superfície em km² ou outra unidade"]],
      conditions: "A unidade depende da unidade de área; geralmente habitantes por km². O indicador não mostra sozinho como as pessoas estão distribuídas dentro da área.",
      example: "Uma cidade com 100.000 habitantes e 50 km² tem densidade média de 2.000 hab/km².",
      warning: "Média municipal não significa que toda parte do município tenha a mesma densidade."
    }
  ];

  formulas["mat-combinatoria"].push(
    {
      name: "Arranjo simples",
      equation: "A(n,p) = n!/(n − p)!",
      origin: "A análise de arranjos desenvolveu-se em problemas de ordenação, contagem, calendários e jogos. A expressão moderna formaliza a escolha de elementos quando a ordem importa.",
      why: "Conta sequências ordenadas de p elementos distintos escolhidos entre n.",
      derivation: ["Para a primeira posição há n opções.", "Para a segunda, n − 1 opções; para a terceira, n − 2.", "Continuando por p posições, multiplicamos n(n−1)...(n−p+1).", "Escrevendo o produto com fatoriais, obtemos n!/(n−p)!."],
      symbols: [["n", "total de elementos disponíveis"], ["p", "número de posições preenchidas"], ["!", "fatorial"]],
      conditions: "A ordem importa e não há repetição.",
      example: "Escolher presidente e vice entre 5 pessoas: A(5,2) = 5×4 = 20.",
      warning: "Se trocar a ordem não muda o grupo escolhido, use combinação em vez de arranjo."
    },
    {
      name: "Permutação simples",
      equation: "P(n) = n!",
      origin: "A contagem de ordenações é parte da análise combinatória, desenvolvida em diferentes tradições e sistematizada em estudos de jogos, arranjos e problemas de probabilidade.",
      why: "Conta todas as maneiras de ordenar n elementos distintos.",
      derivation: ["Na primeira posição há n escolhas.", "Na segunda, restam n − 1; na terceira, n − 2.", "Continue até a última posição, que terá uma escolha.", "Multiplicando as escolhas, n(n−1)...2·1 = n!."],
      symbols: [["n", "quantidade de elementos"], ["n!", "produto de n até 1"]],
      conditions: "Todos os elementos são distintos e todos serão usados.",
      example: "Três livros distintos podem ser ordenados de 3! = 6 maneiras.",
      warning: "Quando há elementos repetidos ou restrições de posição, a contagem muda."
    }
  );
  formulas["mat-funcao-primeiro"] = [
    {
      name: "Função afim e taxa de variação",
      equation: "f(x) = ax + b; a = Δy/Δx",
      origin: "A geometria analítica conectou relações algébricas a representações geométricas. A função afim descreve uma taxa de variação constante e seu gráfico é uma reta.",
      why: "Modela situações em que uma quantidade muda sempre na mesma proporção por unidade da variável independente, somada a um valor inicial.",
      derivation: ["Considere dois pontos de uma reta: (x₁,y₁) e (x₂,y₂).", "A variação vertical é Δy = y₂ − y₁ e a horizontal é Δx = x₂ − x₁.", "A inclinação da reta é a razão constante a = Δy/Δx.", "O valor b é a ordenada quando x = 0; portanto y = ax + b."],
      symbols: [["a", "coeficiente angular ou taxa de variação"], ["b", "valor inicial, intercepto no eixo y"], ["x", "variável independente"], ["f(x)", "valor associado a x"]],
      conditions: "A relação deve ser linear, com taxa de variação constante.",
      example: "Uma corrida custa R$ 6 de bandeirada mais R$ 2 por km: C(x) = 2x + 6.",
      warning: "O coeficiente angular pode ser negativo; ele indica tendência de crescimento ou decrescimento."
    }
  ];
  formulas["mat-estatistica"] = [
    {
      name: "Média aritmética simples",
      equation: "x̄ = (x₁ + x₂ + ... + xₙ)/n",
      origin: "Médias são ferramentas antigas de resumo de quantidades. A estatística moderna ampliou seu uso em demografia, ciência, economia e análise de dados.",
      why: "Resume um conjunto de valores em um único número que representa o equilíbrio da soma.",
      derivation: ["Some todos os valores observados.", "Distribua igualmente essa soma por n observações.", "O valor recebido por cada observação nessa distribuição imaginária é a média: soma/n."],
      symbols: [["x̄", "média aritmética"], ["xᵢ", "cada observação"], ["n", "quantidade de observações"]],
      conditions: "É adequada quando os valores têm a mesma importância ou quando os pesos são iguais.",
      example: "Notas 6, 8 e 10: média = (6+8+10)/3 = 8.",
      warning: "A média pode ser puxada por valores extremos; compare com mediana e distribuição."
    }
  ];
  formulas["mat-geometria-plana"].push({
    name: "Área do círculo",
    equation: "A = πr²",
    origin: "A área do círculo foi estudada por métodos de aproximação desde a Antiguidade. Arquimedes utilizou polígonos inscritos e circunscritos para aproximar propriedades do círculo; a interpretação moderna também se conecta ao limite de somas de áreas.",
    why: "Calcula a região plana limitada por uma circunferência.",
    derivation: ["Imagine dividir o círculo em muitos setores estreitos.", "Reorganize os setores alternadamente para formar uma figura próxima de um paralelogramo.", "A base aproximada é metade do comprimento da circunferência: πr.", "A altura é aproximadamente r. A área tende a (πr)·r = πr² quando os setores ficam muito estreitos."],
    symbols: [["A", "área interna do círculo"], ["π", "constante aproximadamente 3,14159"], ["r", "raio"]],
    conditions: "O raio e a unidade precisam estar na mesma medida; a área fica nessa unidade ao quadrado.",
    example: "Raio 3 cm: A = 9π cm², aproximadamente 28,27 cm².",
    warning: "Se a questão fornece diâmetro, divida por 2 antes de usar a fórmula."
  });
  formulas["fis-newton"].push({
    name: "Impulso e variação da quantidade de movimento",
    equation: "I = F̄ · Δt = Δp",
    origin: "O conceito de quantidade de movimento foi desenvolvido na mecânica clássica para descrever colisões e interações. O impulso conecta uma força aplicada durante um intervalo à alteração do movimento.",
    why: "Ajuda a analisar colisões, frenagens, impactos e o efeito de aumentar o tempo de contato.",
    derivation: ["A segunda lei pode ser escrita como força resultante média igual à variação do momento dividida pelo tempo.", "Multiplique por Δt: F̄Δt = Δp.", "O produto força-tempo é definido como impulso I."],
    symbols: [["I", "impulso, em N·s"], ["F̄", "força resultante média"], ["Δt", "intervalo de tempo"], ["Δp", "variação da quantidade de movimento"]],
    conditions: "Use força média no intervalo ou integre a força variável ao longo do tempo.",
    example: "Uma força média de 20 N atua por 0,5 s: impulso = 10 N·s.",
    warning: "Impulso é vetorial e depende da direção da força resultante."
  });
  formulas["fis-fluidos"].push({
    name: "Densidade",
    equation: "ρ = m/V",
    origin: "A comparação entre massa e volume aparece em práticas antigas de identificação de materiais e foi formalizada em estudos de hidrostática e propriedades da matéria.",
    why: "Permite comparar quanta massa está contida em determinado volume.",
    derivation: ["Escolha uma amostra homogênea do material.", "Meça sua massa m e seu volume V.", "A razão entre essas grandezas define a densidade média: ρ = m/V."],
    symbols: [["ρ", "densidade"], ["m", "massa"], ["V", "volume"]],
    conditions: "A densidade pode depender de temperatura, pressão e composição; indique unidades compatíveis.",
    example: "Massa 200 g em volume 50 cm³: ρ = 4 g/cm³.",
    warning: "Densidade não é sinônimo de peso; é uma razão entre massa e volume."
  });
  formulas["fis-corrente"].push({
    name: "Resistência de um fio uniforme",
    equation: "R = ρₑ · L/A",
    origin: "A relação entre resistência, comprimento, área e material foi desenvolvida experimentalmente na investigação da condução elétrica. A resistividade é uma propriedade do material em determinadas condições.",
    why: "Explica por que fios longos tendem a ter maior resistência e fios mais grossos, menor resistência.",
    derivation: ["Em um material uniforme, a resistência cresce com o comprimento L: mais caminho para a corrente.", "Ela diminui com a área transversal A: há mais seção disponível para a passagem de carga.", "A resistividade ρₑ caracteriza o material.", "Combinando as proporcionalidades, R = ρₑL/A."],
    symbols: [["R", "resistência elétrica"], ["ρₑ", "resistividade do material"], ["L", "comprimento do fio"], ["A", "área da seção transversal"]],
    conditions: "Fio homogêneo, seção uniforme e temperatura considerada constante.",
    example: "Se o comprimento dobra e tudo mais permanece igual, a resistência dobra.",
    warning: "Não confunda ρₑ (resistividade elétrica) com ρ usado para densidade."
  });
  formulas["qui-mol"].push({
    name: "Relação estequiométrica pelos coeficientes",
    equation: "n₁/ν₁ = n₂/ν₂",
    origin: "A estequiometria quantitativa consolidou-se com a química moderna e as leis de conservação e proporções definidas, especialmente no trabalho experimental de Lavoisier e outros químicos.",
    why: "Conecta a quantidade de reagente consumida com a quantidade de produto formada.",
    derivation: ["Balanceie a equação para conservar cada tipo de átomo.", "Os coeficientes ν representam proporções de quantidade de matéria.", "A razão entre a quantidade real n e o coeficiente correspondente deve ser a mesma para as espécies que participam da proporção.", "Use essa igualdade para determinar a quantidade desconhecida."],
    symbols: [["n₁,n₂", "quantidades de matéria das espécies"], ["ν₁,ν₂", "coeficientes estequiométricos balanceados"]],
    conditions: "A equação deve estar balanceada e a reação considerada deve seguir a estequiometria indicada.",
    example: "2H₂ + O₂ → 2H₂O: 2 mol de H₂ reagem com 1 mol de O₂ para formar 2 mol de H₂O.",
    warning: "Coeficientes indicam proporções em mol, não proporções diretas de massa."
  });
  formulas["qui-cinetica"] = [
    {
      name: "Velocidade média de reação",
      equation: "v = −Δ[reagente]/Δt = Δ[produto]/Δt",
      origin: "A cinética química desenvolveu-se ao investigar como temperatura, concentração, superfície e catalisadores alteram a rapidez das reações.",
      why: "Quantifica a mudança de concentração ao longo do tempo.",
      derivation: ["Meça a concentração de uma espécie em dois instantes.", "Calcule a variação de concentração e divida pelo intervalo de tempo.", "A concentração dos reagentes diminui, por isso usa-se sinal negativo para expressar velocidade positiva de consumo.", "Produtos aumentam, então a variação é positiva."],
      symbols: [["[ ]", "concentração molar"], ["Δ", "variação entre dois instantes"], ["Δt", "intervalo de tempo"], ["v", "velocidade média da reação"]],
      conditions: "A unidade depende da concentração e do tempo, como mol·L⁻¹·s⁻¹. Para comparar espécies, considere coeficientes estequiométricos.",
      example: "Se a concentração de um reagente cai 0,2 mol/L em 10 s, a velocidade média de consumo é 0,02 mol·L⁻¹·s⁻¹.",
      warning: "A velocidade pode mudar durante a reação; valor médio não é necessariamente velocidade instantânea."
    }
  ];
  formulas["qui-eletroquimica"] = [
    {
      name: "Potencial padrão de uma pilha",
      equation: "E°pilha = E°cátodo − E°ânodo",
      origin: "A eletroquímica desenvolveu-se com estudos de pilhas, eletrólise e relações entre reações químicas e eletricidade. Potenciais padrão são definidos por comparação com eletrodos de referência.",
      why: "Permite prever a tendência de uma reação redox em uma pilha em condições padrão.",
      derivation: ["Identifique a semirreação de redução no cátodo e a de oxidação no ânodo.", "As tabelas normalmente apresentam potenciais padrão de redução.", "A tensão da pilha é o potencial de redução do cátodo menos o potencial de redução do ânodo.", "Se E°pilha é positivo, a reação escrita como pilha é espontânea nas condições padrão do modelo."],
      symbols: [["E°pilha", "potencial padrão da pilha"], ["E°cátodo", "potencial padrão de redução no cátodo"], ["E°ânodo", "potencial padrão de redução associado ao ânodo"]],
      conditions: "Use potenciais tabulados como reduções e não multiplique E° pelos coeficientes estequiométricos.",
      example: "Cátodo +0,80 V e ânodo −0,44 V: E°pilha = 0,80 − (−0,44) = 1,24 V.",
      warning: "A diferença de potencial não é obtida somando os módulos sem considerar os sinais."
    }
  ];
  formulas["qui-funcoes-inorganicas"] = [
    {
      name: "pH e concentração de hidrônio",
      equation: "pH = −log₁₀[H₃O⁺]",
      origin: "O pH foi introduzido por Søren Sørensen em 1909 como uma escala logarítmica prática para expressar acidez.",
      why: "Permite comparar concentrações de hidrônio que variam por ordens de grandeza.",
      derivation: ["A concentração de hidrônio é uma grandeza positiva que pode ser muito pequena.", "O logaritmo transforma potências de dez em expoentes.", "O sinal negativo faz com que concentrações maiores correspondam a valores menores de pH."],
      symbols: [["[H₃O⁺]", "concentração de hidrônio em mol/L"], ["log₁₀", "logaritmo decimal"]],
      conditions: "É uma aproximação didática baseada em concentração; atividades químicas são usadas no tratamento rigoroso.",
      example: "1×10⁻⁴ mol/L corresponde aproximadamente a pH 4.",
      warning: "Cada unidade de pH representa uma variação de fator dez na concentração."
    }
  ];

  formulas["mat-bin-newton"] = [
    {
      name: "Binômio de Newton",
      equation: "(a+b)ⁿ = Σ C(n,k) · aⁿ⁻ᵏ · bᵏ",
      origin: "A expansão de potências de binômios tem antecedentes em diferentes tradições matemáticas. O triângulo de coeficientes foi estudado por matemáticos chineses, indianos, persas e europeus; Pascal tornou uma versão muito conhecida, mas não foi seu único descobridor.",
      why: "Permite expandir potências de somas sem multiplicar o binômio repetidamente termo a termo.",
      derivation: ["Escreva (a+b)ⁿ como produto de n fatores iguais: (a+b)(a+b)...(a+b).", "Para formar um termo com bᵏ, escolha em quais k dos n fatores será selecionado b.", "O número de escolhas é C(n,k).", "Em cada escolha, os outros n−k fatores fornecem a, formando aⁿ⁻ᵏbᵏ.", "Somando todos os valores possíveis de k, obtemos a expansão."],
      symbols: [["n", "expoente inteiro não negativo"], ["k", "quantidade de vezes que b aparece"], ["C(n,k)", "coeficiente combinatório"], ["Σ", "soma dos termos para k de 0 até n"]],
      conditions: "A forma apresentada vale para n inteiro não negativo; expansões generalizadas exigem outras condições.",
      example: "(a+b)³ = a³ + 3a²b + 3ab² + b³.",
      warning: "Os coeficientes seguem combinações ou triângulo de Pascal; não são todos iguais a 1."
    }
  ];
  formulas["mat-sistemas"] = [
    {
      name: "Determinante de matriz 2×2",
      equation: "det([[a,b],[c,d]]) = ad − bc",
      origin: "Determinantes desenvolveram-se em métodos para resolver sistemas lineares e estudar transformações. Sua história envolve contribuições de matemáticos de diferentes tradições; não é apenas uma regra de multiplicação cruzada.",
      why: "Ajuda a verificar se um sistema linear 2×2 possui solução única e aparece no cálculo de áreas orientadas e transformações.",
      derivation: ["Considere o sistema ax + by = e e cx + dy = f.", "Ao eliminar uma incógnita, surge o fator ad − bc.", "Se esse valor não for zero, o sistema tem solução única no caso 2×2.", "Esse fator é o determinante da matriz dos coeficientes."],
      symbols: [["a,b,c,d", "elementos da matriz"], ["ad − bc", "determinante da matriz 2×2"]],
      conditions: "A fórmula é específica para matriz 2×2; matrizes maiores exigem outros métodos.",
      example: "Para [[2,1],[3,4]], det = 2×4 − 1×3 = 5.",
      warning: "O determinante pode ser zero; nesse caso, não se conclui que o sistema tenha uma solução única."
    }
  ];
  formulas["mat-funcao-segundo"].push({
    name: "Coordenada x do vértice da parábola",
    equation: "xᵥ = −b/(2a); yᵥ = f(xᵥ)",
    origin: "A coordenada do vértice decorre da simetria da parábola e pode ser obtida por completar quadrados ou pela média das raízes quando elas existem.",
    why: "Localiza o ponto de máximo ou mínimo da função quadrática.",
    derivation: ["Parta de f(x)=ax²+bx+c.", "Complete quadrados: f(x)=a(x+b/(2a))² − (b²−4ac)/(4a).", "O quadrado é mínimo quando seu conteúdo é zero.", "Logo o vértice ocorre em x = −b/(2a); substitua esse valor na função para encontrar y."],
    symbols: [["a,b,c", "coeficientes da função quadrática"], ["xᵥ", "abscissa do vértice"], ["yᵥ", "ordenada do vértice"]],
    conditions: "a deve ser diferente de zero. Se a > 0, o vértice é mínimo; se a < 0, é máximo.",
    example: "f(x)=−x²+6x+2: xᵥ=3 e yᵥ=f(3)=11.",
    warning: "−b/(2a) é a coordenada x; o valor máximo ou mínimo é yᵥ, não xᵥ."
  });
  formulas["mat-geometria-espacial"].push({
    name: "Volume da esfera",
    equation: "V = (4/3)πr³",
    origin: "O volume da esfera foi investigado na geometria grega. Arquimedes demonstrou relações entre esfera, cilindro e cone usando métodos de exaustão, um precursor do raciocínio de limite.",
    why: "Calcula o espaço tridimensional ocupado por uma esfera.",
    derivation: ["Considere secções circulares da esfera em diferentes alturas.", "A área de cada secção varia com a distância ao centro, formando uma soma contínua de áreas.", "Ao somar essas secções por um processo de exaustão, obtém-se o volume 4πr³/3.", "A demonstração moderna pode ser feita por integração, mas o resultado também possui demonstrações geométricas clássicas."],
    symbols: [["V", "volume da esfera"], ["r", "raio"], ["π", "constante pi"]],
    conditions: "Use o raio, não o diâmetro; o resultado fica em unidades cúbicas.",
    example: "Raio 3 cm: V = (4/3)π×27 = 36π cm³.",
    warning: "O raio aparece elevado ao cubo; dobrar o raio multiplica o volume por 8."
  });
  formulas["fis-dilatacao"] = [
    {
      name: "Dilatação linear",
      equation: "ΔL = L₀ · α · ΔT",
      origin: "A dilatação térmica foi investigada experimentalmente em materiais submetidos a mudanças de temperatura. O coeficiente α representa a resposta característica do material em um intervalo.",
      why: "Estima a alteração do comprimento de um sólido quando sua temperatura varia.",
      derivation: ["Para pequenas variações de temperatura, observa-se que a variação relativa do comprimento é aproximadamente proporcional a ΔT.", "A razão de proporcionalidade é o coeficiente de dilatação linear α.", "Escreva ΔL/L₀ = αΔT e reorganize para ΔL = L₀αΔT."],
      symbols: [["ΔL", "variação do comprimento"], ["L₀", "comprimento inicial"], ["α", "coeficiente de dilatação linear"], ["ΔT", "variação de temperatura"]],
      conditions: "Aproximação para pequenas variações e material dentro do intervalo em que α pode ser considerado constante.",
      example: "Uma barra de 2 m, α=1,2×10⁻⁵ °C⁻¹ e ΔT=50 °C: ΔL=0,0012 m = 1,2 mm.",
      warning: "Use ΔT, não a temperatura final isolada. Confira as unidades do coeficiente."
    }
  ];
  formulas["fis-calorimetria"].push({
    name: "Calor latente",
    equation: "Q = m · L",
    origin: "O estudo de mudanças de fase e calor latente desenvolveu-se com a calorimetria e investigações sobre fusão, vaporização e conservação de energia.",
    why: "Calcula a energia transferida durante uma mudança de estado físico sem variar a temperatura durante a transformação idealizada.",
    derivation: ["Em uma mudança de fase, a temperatura permanece constante enquanto a energia altera a organização e as interações entre partículas.", "Define-se calor latente L como energia necessária por unidade de massa.", "Da definição L = Q/m, resulta Q = mL."],
    symbols: [["Q", "energia transferida"], ["m", "massa"], ["L", "calor latente específico"]],
    conditions: "Para a mudança de fase considerada e sob condições especificadas; use L correspondente à fusão ou vaporização.",
    example: "Para vaporizar 0,2 kg de água, use o calor latente de vaporização fornecido no problema e multiplique pela massa.",
    warning: "Durante a mudança de fase, não use Q=mcΔT como se a temperatura variasse."
  });
  formulas["fis-fluidos"].push({
    name: "Empuxo — princípio de Arquimedes",
    equation: "E = ρfluido · Vdeslocado · g",
    origin: "O princípio é associado a Arquimedes e ao estudo da flutuação. A força resultante de pressão exercida pelo fluido equivale ao peso do fluido deslocado.",
    why: "Explica por que corpos flutuam, afundam ou parecem ter peso menor quando imersos.",
    derivation: ["A pressão do fluido aumenta com a profundidade.", "A pressão na parte inferior do corpo é maior que na parte superior, criando uma força resultante para cima.", "Essa resultante equivale ao peso do volume de fluido deslocado.", "Como massa do fluido deslocado é ρV, seu peso é ρVg."],
    symbols: [["E", "empuxo"], ["ρfluido", "densidade do fluido"], ["Vdeslocado", "volume de fluido deslocado"], ["g", "aceleração gravitacional"]],
    conditions: "Use o volume efetivamente submerso e a densidade do fluido.",
    example: "Um corpo desloca 0,002 m³ de água, ρ=1000 kg/m³ e g=10 m/s²: E=20 N.",
    warning: "Empuxo depende do fluido e do volume deslocado, não diretamente da massa do corpo."
  });
  formulas["fis-capacitores"] = [
    {
      name: "Capacitância",
      equation: "C = Q/ΔV",
      origin: "A capacitância foi estudada com o desenvolvimento de dispositivos capazes de armazenar carga e energia elétrica, como a garrafa de Leyden e os capacitores modernos.",
      why: "Mede quanta carga um capacitor armazena para uma dada diferença de potencial.",
      derivation: ["Em um capacitor, placas acumulam cargas de sinais opostos.", "Para um capacitor ideal linear, a carga armazenada é proporcional à diferença de potencial.", "A constante de proporcionalidade é a capacitância C: Q=CΔV.", "Reorganizando, C=Q/ΔV."],
      symbols: [["C", "capacitância em farads"], ["Q", "módulo da carga armazenada"], ["ΔV", "diferença de potencial"]],
      conditions: "Capacitância depende da geometria e do material dielétrico; a relação linear vale para capacitores usuais no regime estudado.",
      example: "Q=4 μC e ΔV=2 V: C=2 μF.",
      warning: "Capacitância não é a carga: a unidade é farad, equivalente a coulomb por volt."
    }
  ];
  formulas["fis-magnetismo"] = [
    {
      name: "Força magnética sobre uma carga em movimento",
      equation: "F = |q| · v · B · sen θ",
      origin: "A relação faz parte da força de Lorentz, desenvolvida na unificação dos fenômenos elétricos e magnéticos no século XIX.",
      why: "Descreve a força magnética sobre uma carga em movimento dentro de um campo magnético.",
      derivation: ["Experimentos mostram que a força depende do módulo da carga e da velocidade.", "Ela também depende da intensidade do campo magnético e do ângulo entre velocidade e campo.", "A componente perpendicular da velocidade é v sen θ; por isso F = |q|vB sen θ."],
      symbols: [["q", "carga elétrica"], ["v", "velocidade da carga"], ["B", "campo magnético"], ["θ", "ângulo entre v e B"]],
      conditions: "A força magnética é nula para carga em repouso ou movimento paralelo ao campo; a direção é perpendicular a v e B.",
      example: "Se a carga se move paralelamente ao campo (θ=0°), sen θ=0 e a força magnética é nula.",
      warning: "A direção da força depende do sinal da carga; use a regra da mão direita para carga positiva."
    }
  ];
  formulas["qui-radioatividade"] = [
    {
      name: "Lei do decaimento radioativo",
      equation: "N(t) = N₀ · (1/2)^(t/T½)",
      origin: "O decaimento radioativo foi investigado após a descoberta da radioatividade no final do século XIX. Medidas mostraram um comportamento exponencial caracterizado por uma meia-vida.",
      why: "Estima quantos núcleos radioativos permanecem após determinado tempo.",
      derivation: ["Após uma meia-vida T½, resta metade: N=N₀/2.", "Após duas meias-vidas, resta metade da metade: N=N₀(1/2)².", "Após k meias-vidas, resta N=N₀(1/2)ᵏ.", "Como k=t/T½, obtemos N(t)=N₀(1/2)^(t/T½)."],
      symbols: [["N₀", "quantidade inicial de núcleos"], ["N(t)", "quantidade após tempo t"], ["T½", "meia-vida"], ["t", "tempo decorrido"]],
      conditions: "Modelo estatístico para grande número de núcleos radioativos de um isótopo com meia-vida constante.",
      example: "Após 3 meias-vidas, resta (1/2)³ = 1/8 da quantidade inicial.",
      warning: "Meia-vida não significa que cada núcleo individual dure exatamente esse tempo; é uma propriedade estatística da amostra."
    }
  ];

  const formulaRefs = {
    "mat-pa-pg": ["https://mathshistory.st-andrews.ac.uk/HistTopics/History_overview/"],
    "mat-funcao-segundo": ["https://mathshistory.st-andrews.ac.uk/HistTopics/Quadratic_etc_equations/"],
    "mat-probabilidade": ["https://mathshistory.st-andrews.ac.uk/HistTopics/History_overview/"],
    "mat-geometria-plana": ["https://mathshistory.st-andrews.ac.uk/Biographies/Pythagoras/"],
    "mat-analitica": ["https://mathshistory.st-andrews.ac.uk/HistTopics/History_overview/"],
    "fis-newton": ["https://openstax.org/books/physics/pages/4-introduction"],
    "fis-trabalho-energia": ["https://openstax.org/books/college-physics-2e/pages/7-2-kinetic-energy-and-the-work-energy-theorem"],
    "fis-corrente": ["https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits"],
    "fis-fluidos": ["https://openstax.org/books/college-physics/pages/11-introduction"],
    "fis-calorimetria": ["https://openstax.org/books/college-physics/pages/14-introduction"],
    "fis-ondas": ["https://openstax.org/books/college-physics/pages/16-introduction"],
    "qui-mol": ["https://goldbook.iupac.org/terms/view/M03980", "https://www.bipm.org/en/si-base-units/mole"],
    "qui-solucoes": ["https://openstax.org/books/chemistry-2e/pages/3-3-molarity"],
    "qui-equilibrio": ["https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh"],
    "geo-cartografia": ["https://www.open.edu/openlearn/"],
    "mat-combinatoria": ["https://mathshistory.st-andrews.ac.uk/HistTopics/History_overview/"],
    "mat-bin-newton": ["https://mathshistory.st-andrews.ac.uk/HistTopics/History_overview/"],
    "mat-trigonometria": ["https://mathshistory.st-andrews.ac.uk/HistTopics/History_overview/"],
    "mat-geometria-espacial": ["https://mathshistory.st-andrews.ac.uk/HistTopics/History_overview/"],
    "mat-estatistica": ["https://mathshistory.st-andrews.ac.uk/HistTopics/History_overview/"],
    "fis-circular": ["https://openstax.org/books/college-physics/pages/6-introduction"],
    "fis-gravitacao": ["https://openstax.org/books/college-physics/pages/6-introduction"],
    "fis-coulomb": ["https://openstax.org/books/college-physics/pages/18-introduction"],
    "fis-hooke": ["https://openstax.org/books/college-physics/pages/5-introduction"],
    "fis-dilatacao": ["https://openstax.org/books/college-physics/pages/14-introduction"],
    "fis-capacitores": ["https://openstax.org/books/college-physics/pages/19-introduction"],
    "fis-magnetismo": ["https://openstax.org/books/college-physics/pages/22-introduction"],
    "qui-estados": ["https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law"],
    "qui-cinetica": ["https://openstax.org/books/chemistry-2e/pages/12-introduction"],
    "qui-eletroquimica": ["https://openstax.org/books/chemistry-2e/pages/17-introduction"],
    "qui-radioatividade": ["https://openstax.org/books/chemistry-2e/pages/21-introduction"],
    "qui-funcoes-inorganicas": ["https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh"],
    "bio-mendel": ["https://www.genome.gov/genetics-glossary/Mendelian-Inheritance"],
    "geo-populacao-brasil": ["https://www.ibge.gov.br/"]
  };

  const learning = {
    version: 1,
    subjectGuides,
    moduleGuides: moduleTitles,
    formulas,
    formulaRefs,
    historyNotes: {
      algebra: "A álgebra não surgiu pronta: problemas de contagem, áreas e partilhas em diferentes civilizações desenvolveram métodos que depois foram generalizados e simbolizados.",
      calculation: "O cálculo foi organizado no século XVII por Newton e Leibniz de forma independente, apoiando-se em ideias anteriores sobre tangentes, áreas, movimento e séries.",
      periodicTable: "A tabela periódica foi construída a partir de classificações anteriores. Mendeleev e Lothar Meyer publicaram ordenações em 1869–1870; a organização moderna por número atômico veio depois.",
      mole: "O mol é hoje uma unidade definida por um número exato de entidades, não pela massa de um elemento específico."
    }
  };

  D.learning = learning;
})();