/* ============================================================
   BLOG — posts montados pelo método do Guia de Produção de Blog:
   cabeçalho da marca, bloco SEO, título, resumo rápido, introdução,
   seções H2, tabela, FAQ, CTA e fontes. Sem emoji e sem exclamação.
   Cada post tem uma palavra-chave principal diferente, com a cidade.
   Para publicar um novo texto, copie um bloco e troque o conteúdo.
   ============================================================ */
const BLOG = [
  {
    id: "avaliar-vizinhanca-antes-de-comprar-sao-carlos",
    data: "25 de dezembro de 2026",
    foto: "assets/img/blog/avaliar-vizinhanca-antes-de-comprar.webp",
    fotoMini: "assets/img/blog/avaliar-vizinhanca-antes-de-comprar-mini.webp",
    alt: "Vista do bairro a partir de uma janela de apartamento do Edifício Trieste, com telhados, árvores e prédios ao fundo",
    titulo: "Como avaliar a vizinhança antes de comprar em São Carlos",
    resumo: "O que observar no entorno de um apartamento antes de fechar a compra: rotina da rua, comércio, ruído, circulação e conversa com quem já mora lá.",
    seo: {
      kw: "como avaliar a vizinhança antes de comprar em São Carlos",
      meta: "Como avaliar a vizinhança antes de comprar em São Carlos: o que observar na rua, em horários diferentes, e o que perguntar a quem já mora no prédio.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 25 de dezembro de 2026"
    },
    resumoRapido: "O apartamento é só parte da compra: o entorno também entra na rotina. Visite a região em dias e horários diferentes, observe o movimento, o barulho, o comércio e o trânsito, e converse com moradores do prédio e da rua. Uma visita rápida em horário calmo mostra pouco do dia a dia.",
    intro: "Quem compra um apartamento escolhe também a rua, os vizinhos e o caminho de todos os dias. Planta e acabamento se conferem na visita, mas o entorno só se conhece com observação. Este texto reúne o que olhar, em que horários e o que perguntar, sem prometer nada sobre valorização.",
    secoes: [
      {
        titulo: "Por que o entorno pesa na decisão",
        paragrafos: [
          "O apartamento se reforma, mas a vizinhança não. Barulho, trânsito e falta de serviços por perto são difíceis de mudar depois da compra, e afetam a rotina de quem mora e o interesse de quem vier a comprar ou alugar no futuro.",
          "Por isso, vale tratar a avaliação do entorno como uma etapa da compra, tão importante quanto conferir documentos e metragem."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Visite em horários diferentes",
        paragrafos: [
          "Uma rua tranquila numa tarde de domingo pode ser movimentada em um dia útil. Passe pelo local de manhã, no fim da tarde e à noite, e em pelo menos um dia de semana e um de fim de semana.",
          "Em cada visita, fique alguns minutos parado na calçada. Ouça os sons, observe quem passa e veja como é a circulação de carros e de pedestres."
        ],
        bullets: [
          "Manhã: movimento de saída para o trabalho e para a escola.",
          "Fim da tarde: trânsito, estacionamento e volta para casa.",
          "Noite: iluminação, movimento de pessoas e barulho de bares ou comércio.",
          "Fim de semana: eventos, feiras e uso da rua para lazer."
        ],
        callout: null
      },
      {
        titulo: "O que observar na rua",
        paragrafos: [
          "Olhe o estado das calçadas, a iluminação pública, a limpeza e a conservação dos imóveis vizinhos. Esses sinais mostram o cuidado com a região.",
          "Veja também como os carros estacionam, se há espaço para quem visita e se a entrada do prédio tem boa visibilidade da rua."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Tire fotos e anote o que viu em cada horário. Depois de visitar três ou quatro opções, a memória mistura os detalhes." }
      },
      {
        titulo: "Comércio, serviços e deslocamento",
        paragrafos: [
          "Liste o que você usa toda semana: mercado, farmácia, padaria, academia, escola, ponto de ônibus. Depois confira, a pé ou de carro, quanto tempo leva cada trajeto no horário em que você realmente faz.",
          "Se você vai ao trabalho ou à faculdade todos os dias, faça o percurso completo uma vez no horário de pico antes de decidir."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Barulho e movimento",
        paragrafos: [
          "Perceba se há bares, obras, escolas, avenidas ou oficinas por perto. Ruído varia conforme o andar e a posição do apartamento, e uma janela voltada para a rua tem experiência diferente de uma voltada para o fundo.",
          "Se possível, peça para ficar alguns minutos dentro do apartamento com as janelas abertas e depois fechadas, para comparar."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Converse com quem já mora lá",
        paragrafos: [
          "Moradores do prédio e da rua sabem o que a visita não mostra: alagamento em dia de chuva, falta de vaga, barulho em certos horários, segurança. Uma conversa curta na portaria ou na calçada costuma render informação útil.",
          "Pergunte também sobre a administração do condomínio e sobre o convívio entre os vizinhos."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que a Marins informa",
        paragrafos: [
          "Este texto é uma orientação geral. Segundo os dados da empresa, o único empreendimento da Marins Engenharia com apartamentos à venda hoje é o Edifício Trentino, na Rua Padre Teixeira, 1456.",
          "A foto mostra a vista do bairro a partir de um apartamento do Edifício Trieste, na Rua Padre Teixeira, 1465, que já está vendido. Para conhecer o entorno do Trentino e os apartamentos disponíveis, fale com o time de vendas e visite o local."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Roteiro de visita ao entorno",
      colunas: ["O que conferir", "Como conferir", "Por que importa"],
      linhas: [
        ["Movimento da rua", "Visitar em horários e dias diferentes", "A rotina muda ao longo do dia"],
        ["Barulho", "Ouvir da calçada e de dentro do apartamento", "Afeta o descanso e o home office"],
        ["Serviços por perto", "Listar o que usa na semana e fazer o trajeto", "Define o tempo gasto no dia a dia"],
        ["Conservação do local", "Olhar calçadas, iluminação e imóveis vizinhos", "Mostra o cuidado com a região"],
        ["Experiência de moradores", "Conversar na portaria e na rua", "Revela o que a visita não mostra"]
      ],
      destaque: null
    },
    faq: [
      { p: "Quantas vezes devo visitar a região antes de comprar?",
        r: "Não há número fixo. O ideal é ir pelo menos em dois horários diferentes e em um dia de semana e um de fim de semana." },
      { p: "Vale conversar com os moradores do prédio?",
        r: "Sim. Quem mora no local conhece o dia a dia, como barulho, vagas e convívio, e costuma responder com franqueza se for abordado com educação." },
      { p: "O entorno influencia a revenda ou a locação?",
        r: "Pode influenciar, porque compradores e inquilinos também avaliam o entorno. Mas isso não garante valorização, e cada caso depende de vários fatores." },
      { p: "Como avaliar o barulho de um apartamento?",
        r: "Fique alguns minutos dentro dele, com janelas abertas e fechadas, e em horários diferentes. A posição do apartamento no prédio muda bastante o resultado." },
      { p: "Posso tirar dúvidas sobre apartamentos da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça o Edifício Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para saber quais apartamentos estão disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "quanto-tempo-vender-apartamento-sao-carlos",
    data: "23 de dezembro de 2026",
    foto: "assets/img/blog/tempo-para-vender-apartamento.webp",
    fotoMini: "assets/img/blog/tempo-para-vender-apartamento-mini.webp",
    alt: "Fachada do Edifício Trivoli, da Marins Engenharia, na Rua São Joaquim, 2225, vista de baixo, com janelas envidraçadas e céu azul",
    titulo: "Quanto tempo leva para vender um apartamento em São Carlos",
    resumo: "O que costuma influenciar o prazo de venda de um apartamento: preço, estado do imóvel, documentos, divulgação e financiamento do comprador.",
    seo: {
      kw: "quanto tempo leva para vender um apartamento em São Carlos",
      meta: "Quanto tempo leva para vender um apartamento em São Carlos: o que pesa no prazo, como preparar o imóvel e os documentos antes de anunciar.",
      categoria: "Venda de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 23 de dezembro de 2026"
    },
    resumoRapido: "Não existe um prazo fixo para vender um apartamento. O tempo depende do preço pedido, do estado do imóvel, da documentação em ordem, da divulgação e do tempo que o comprador leva para obter financiamento. Quem prepara esses pontos antes de anunciar costuma evitar atrasos.",
    intro: "Quem decide vender um apartamento quer saber em quanto tempo o negócio será fechado. Não há resposta única, e qualquer número prometido sem conhecer o imóvel deve ser visto com cautela. Este texto explica o que costuma alongar ou encurtar a venda, sem citar prazos ou valores.",
    secoes: [
      {
        titulo: "Por que não existe prazo certo",
        paragrafos: [
          "Cada apartamento tem um perfil de comprador diferente. O que atrai uma pessoa pode não interessar a outra, e a venda só acontece quando preço, condição do imóvel e necessidade do comprador se encontram.",
          "Além disso, a venda tem etapas depois do acordo: documentos, avaliação do banco, escritura e registro. O prazo total soma o tempo de encontrar o comprador e o tempo de concluir essas etapas."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O preço pedido",
        paragrafos: [
          "O preço é, em geral, o ponto que mais pesa. Um valor muito acima do que o mercado aceita afasta visitas. Um valor muito abaixo pode vender rápido, mas com perda para o dono.",
          "Para definir o preço, compare apartamentos parecidos no mesmo bairro, com metragem, andar, vaga e estado de conservação semelhantes. Uma avaliação feita por corretor ou profissional da área ajuda a ter uma referência."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Preço de anúncio e preço de venda nem sempre coincidem. Esteja pronto para uma negociação." }
      },
      {
        titulo: "O estado do imóvel",
        paragrafos: [
          "Um apartamento limpo, iluminado e com pequenos reparos feitos passa uma impressão melhor na visita. Pintura desgastada, vazamento, infiltração ou piso solto levam o comprador a pedir desconto ou a desistir.",
          "Antes de anunciar, vale revisar o que é simples de resolver e ter à mão o que é de conhecimento do comprador, como as regras do condomínio e o valor mensal da taxa."
        ],
        bullets: [
          "Revisar pintura, torneiras, tomadas e esquadrias.",
          "Resolver sinais de umidade antes das visitas.",
          "Deixar o ambiente organizado e com boa luz.",
          "Ter fotos claras e atuais para o anúncio."
        ],
        callout: null
      },
      {
        titulo: "Documentos em ordem",
        paragrafos: [
          "Documentação incompleta é uma das causas mais comuns de atraso. O comprador, e o banco quando há financiamento, vão pedir a matrícula do imóvel, a prova de que o condomínio e os impostos estão em dia e os documentos pessoais do vendedor.",
          "Levantar esses papéis antes de anunciar encurta o tempo entre o acordo e a escritura. Se houver pendência, como dívida registrada ou falta de averbação, ela precisa ser resolvida antes."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Divulgação e visitas",
        paragrafos: [
          "Um anúncio com fotos boas, metragem, número de dormitórios, vagas e valor do condomínio atrai visitas mais qualificadas. Informação faltando gera perguntas repetidas e perda de interesse.",
          "Seja flexível com horários de visita e responda rápido. Quem demora para responder costuma perder o interessado para outra opção."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Financiamento do comprador",
        paragrafos: [
          "Muitos compradores dependem de financiamento. Depois do acordo, o banco analisa o crédito do comprador e avalia o imóvel, e essas etapas levam um tempo que o vendedor não controla.",
          "Por isso, o prazo entre a proposta aceita e o recebimento do valor pode ser maior do que o da negociação em si. Pergunte ao comprador em que fase está a aprovação do crédito."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que a Marins informa",
        paragrafos: [
          "Este texto é uma orientação geral e não se refere a prazos de venda de nenhum empreendimento da Marins Engenharia. Segundo os dados da empresa, o único empreendimento com apartamentos à venda hoje é o Edifício Trentino, na Rua Padre Teixeira, 1456.",
          "A foto mostra a fachada do Edifício Trivoli, na Rua São Joaquim, 2225, que já está vendido. Para saber quais unidades do Trentino estão disponíveis, fale com o time de vendas."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "O que influencia o prazo de venda",
      colunas: ["Fator", "O que fazer", "Efeito no prazo"],
      linhas: [
        ["Preço", "Comparar com imóveis parecidos na região", "Preço fora do mercado alonga a venda"],
        ["Estado do imóvel", "Fazer reparos simples antes das visitas", "Imóvel conservado negocia melhor"],
        ["Documentos", "Reunir matrícula, certidões e comprovantes", "Papéis em ordem evitam atraso na escritura"],
        ["Divulgação", "Anunciar com fotos e dados completos", "Atrai visitas mais qualificadas"],
        ["Financiamento", "Acompanhar a aprovação do comprador", "A análise do banco leva tempo"]
      ],
      destaque: null
    },
    faq: [
      { p: "Existe um prazo médio para vender um apartamento?",
        r: "Não há prazo fixo. Ele varia conforme o preço, o estado do imóvel, a documentação e o perfil do comprador. Desconfie de quem promete prazo sem ver o apartamento." },
      { p: "Baixar o preço acelera a venda?",
        r: "Pode atrair mais interessados, mas deve ser uma decisão baseada na comparação com imóveis parecidos, e não só na pressa." },
      { p: "O que mais atrasa a venda depois da proposta aceita?",
        r: "Em geral, documentação pendente e a análise de crédito e de avaliação do imóvel pelo banco, quando o comprador financia." },
      { p: "Preciso de corretor para vender?",
        r: "Não é obrigatório, mas o corretor pode ajudar na avaliação, na divulgação e na organização dos documentos. Combine a comissão por escrito antes." },
      { p: "Posso tirar dúvidas sobre apartamentos da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça o Edifício Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para saber quais apartamentos estão disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "comprar-imovel-filho-estudar-sao-carlos",
    data: "11 de dezembro de 2026",
    foto: "assets/img/blog/comprar-imovel-filho-estudar-fachada.webp",
    fotoMini: "assets/img/blog/comprar-imovel-filho-estudar-fachada-mini.webp",
    alt: "Fachada do Edifício Turim, na Rua São Joaquim, 1885, vista de baixo, com janelas, faixa de vidro e céu azul",
    titulo: "Comprar imóvel para o filho estudar em São Carlos",
    resumo: "O que a família deve pensar antes de comprar um apartamento para o filho estudar fora: contas, documentos, regras do prédio e o uso do imóvel depois.",
    seo: {
      kw: "comprar imóvel para o filho estudar em São Carlos",
      meta: "Comprar imóvel para o filho estudar em São Carlos: o que a família deve avaliar em custos, documentos, regras do prédio e uso futuro do apartamento.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 11 de dezembro de 2026"
    },
    resumoRapido: "Comprar um apartamento para o filho estudar é uma decisão da família, não só do estudante. Vale somar as despesas mensais, definir quem assina e quem responde pelo imóvel, ler as regras do condomínio e pensar no que será feito com o apartamento quando os estudos terminarem.",
    intro: "Muitas famílias que moram em outra cidade consideram comprar um apartamento para o filho estudar em São Carlos, em vez de pagar aluguel durante a graduação. Este texto reúne o que costuma pesar nessa decisão, de forma geral e sem prometer retorno.",
    secoes: [
      {
        titulo: "Comece pelo tempo e pelo orçamento",
        paragrafos: [
          "Antes de olhar apartamentos, a família precisa responder a duas perguntas: por quanto tempo o imóvel será usado para estudo e quanto cabe no orçamento, somando a compra e as despesas de todo mês.",
          "O aluguel dá flexibilidade se o curso for curto ou se houver chance de o estudante mudar de cidade. A compra faz mais sentido quando a família já pretende manter o imóvel por mais tempo."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Quem compra e em nome de quem",
        paragrafos: [
          "O comprador é quem assina a escritura e responde pelo imóvel. Em geral, a família decide em nome de quem o apartamento ficará e quem acompanhará o pagamento, as contas e as decisões do condomínio.",
          "Se o estudante for menor de idade, a compra envolve regras próprias. Converse com um advogado ou com o cartório antes de fechar negócio, para saber o que precisa ser feito."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Dúvidas sobre quem pode assinar e em nome de quem registrar o imóvel devem ser tiradas com um profissional habilitado, não só com a construtora." }
      },
      {
        titulo: "A conta mensal",
        paragrafos: [
          "Além do pagamento do imóvel, entram despesas fixas que continuam depois da compra. Some tudo antes de decidir."
        ],
        bullets: [
          "Condomínio, que é rateado entre os moradores e varia conforme o prédio.",
          "IPTU, cobrado pela prefeitura sobre o imóvel.",
          "Energia, água, internet e, se houver, gás.",
          "Mobília e eletrodomésticos básicos, se o apartamento for entregue vazio.",
          "Manutenção e pequenos reparos ao longo dos anos."
        ],
        callout: null
      },
      {
        titulo: "Escolha o apartamento pela rotina do estudante",
        paragrafos: [
          "O estudante vai usar o apartamento para dormir, comer e estudar. Por isso, a planta bem aproveitada pesa mais do que a metragem. Veja se há espaço para uma mesa de estudo, luz natural, tomada e ventilação.",
          "Pense também no trajeto até a aula e nos serviços do dia a dia, como mercado e farmácia. Um apartamento fácil de chegar a pé reduz gasto e tempo no deslocamento."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Regras do prédio e uso futuro",
        paragrafos: [
          "Leia a convenção e o regimento do condomínio. Eles tratam de visitas, barulho, uso das áreas comuns e, em muitos casos, de locação. Se a família pensa em alugar o apartamento depois da formatura, confirme o que é permitido.",
          "Um imóvel com planta simples, boa localização e documentação em dia costuma ser mais fácil de alugar ou vender, mas isso não é garantia de retorno ou de valorização."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que a Marins informa",
        paragrafos: [
          "Segundo os dados da Marins Engenharia, o único empreendimento com apartamentos à venda hoje é o Edifício Trentino, na Rua Padre Teixeira, 1456. Os apartamentos têm 64,52 m², com dois dormitórios, sendo uma suíte, sala com dois ambientes, cozinha, área de serviço e varanda gourmet.",
          "A foto deste texto mostra a fachada do Edifício Turim, na Rua São Joaquim, 1885, que já está vendido. Para saber quais unidades do Trentino estão disponíveis, fale com o time de vendas."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "O que a família deve decidir antes de comprar",
      colunas: ["Ponto", "O que decidir", "Por quê"],
      linhas: [
        ["Tempo de uso", "Quantos anos o imóvel servirá ao estudo", "Define se compra ou aluguel cabe melhor"],
        ["Titularidade", "Em nome de quem fica o imóvel", "Quem assina responde pelo apartamento"],
        ["Conta mensal", "Condomínio, IPTU, energia, água e internet", "Gasto fixo que continua depois da compra"],
        ["Rotina", "Trajeto até a aula e espaço de estudo", "O apartamento é também lugar de estudar"],
        ["Uso futuro", "Morar, alugar ou vender depois", "A convenção pode limitar a locação"]
      ],
      destaque: null
    },
    faq: [
      { p: "Vale mais a pena comprar ou alugar para o filho estudar?",
        r: "Depende do tempo de estudo e do orçamento da família. O aluguel é mais flexível, e a compra faz sentido para quem pretende manter o imóvel. Nenhuma das duas opções garante retorno." },
      { p: "O imóvel pode ficar no nome do filho?",
        r: "Pode, mas as regras mudam se ele for menor de idade. Procure um advogado ou o cartório para saber como proceder." },
      { p: "Posso alugar o apartamento depois da formatura?",
        r: "Em geral sim, mas confira a convenção do condomínio, que pode ter regras sobre locação." },
      { p: "O estudante precisa de vaga de garagem?",
        r: "Depende do meio de transporte. Se ele não vai ter carro, a vaga pode ser dispensável agora, mas pesar numa futura venda ou locação." },
      { p: "Como falar com a Marins sobre o Trentino?",
        r: "O time de vendas responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça o Edifício Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para saber quais apartamentos estão disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "cooktop-eletrico-fogao-sao-carlos",
    data: "9 de dezembro de 2026",
    foto: "assets/img/blog/cooktop-eletrico-fogao-cozinha.webp",
    fotoMini: "assets/img/blog/cooktop-eletrico-fogao-cozinha-mini.webp",
    alt: "Cozinha de apartamento do Edifício Ferretto, da Marins Engenharia, com cooktop elétrico, coifa e balcão americano",
    titulo: "Cooktop elétrico ou fogão em apartamento em São Carlos",
    resumo: "Como o cooktop elétrico e o fogão funcionam em uma cozinha de apartamento, o que muda na rotina e o que conferir antes de comprar.",
    seo: {
      kw: "cooktop elétrico ou fogão em apartamento em São Carlos",
      meta: "Cooktop elétrico ou fogão em apartamento em São Carlos: como cada um funciona, o que muda na cozinha e o que conferir antes de comprar.",
      categoria: "Morar em condomínio",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 9 de dezembro de 2026"
    },
    resumoRapido: "O cooktop é uma superfície de cozimento embutida na bancada, e o do tipo elétrico funciona com energia da tomada. O fogão é um equipamento independente, em geral ligado ao gás. A cozinha é projetada para um dos dois, então vale conferir o ponto de gás ou de energia, a coifa e as regras do condomínio antes de decidir.",
    intro: "Na hora de escolher um apartamento, a cozinha pesa mais do que parece. Algumas são pensadas para fogão, outras para cooktop elétrico embutido na bancada. Este texto explica, de forma geral, como cada opção funciona e o que observar na visita.",
    secoes: [
      {
        titulo: "O que é cada equipamento",
        paragrafos: [
          "O fogão é um equipamento independente, com queimadores e, em geral, forno. Ele fica no chão, encostado na parede ou entre armários, e costuma usar gás.",
          "O cooktop é só a parte de cima: uma superfície de cozimento embutida na bancada. Existem modelos a gás e modelos elétricos. Nos elétricos, não há chama nem botijão, e o equipamento depende de um ponto de energia na cozinha."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que muda na rotina",
        paragrafos: [
          "A diferença aparece no uso e na limpeza. Veja o que costuma pesar em cada caso."
        ],
        bullets: [
          "Cooktop elétrico: a superfície é lisa e a limpeza costuma ser mais simples.",
          "Cooktop elétrico: depende de energia, então o cozimento para se faltar luz.",
          "Fogão: dá para cozinhar com chama e, quando tem forno, assar no mesmo equipamento.",
          "Fogão: pede gás, seja encanado ou de botijão, e espaço no chão da cozinha.",
          "Cooktop: libera o espaço abaixo da bancada para gavetas ou um forno separado."
        ],
        callout: null
      },
      {
        titulo: "Panelas e utensílios",
        paragrafos: [
          "Cada tipo de cooktop elétrico trata o calor de um jeito, e nem toda panela rende bem em todos. Antes de comprar o jogo de panelas, leia as orientações do fabricante do equipamento.",
          "No fogão a gás, a escolha de panelas costuma ser mais livre. Mesmo assim, o tamanho da trempe e dos queimadores limita o diâmetro das panelas."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Instalação, troca e manutenção do equipamento, seja a gás ou elétrico, devem ser feitas por profissional habilitado." }
      },
      {
        titulo: "Coifa, ventilação e bancada",
        paragrafos: [
          "Com qualquer equipamento, a cozinha precisa tirar o calor e o cheiro do cozimento. Confira se há coifa ou ponto para instalá-la e por onde ela descarrega o ar.",
          "Veja também a altura e o material da bancada. O cooktop é embutido, e o recorte da bancada é feito para um tamanho de equipamento. Trocar por um modelo maior ou menor pode exigir ajuste."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que conferir antes de comprar",
        paragrafos: [
          "Leve esta lista para a visita e para a conversa com a construtora ou com a administração."
        ],
        bullets: [
          "A cozinha tem ponto de gás, ponto elétrico para cooktop ou os dois?",
          "O cooktop já vem instalado ou é preciso comprá-lo?",
          "Se houver troca de equipamento, o que o regimento do condomínio exige?",
          "Onde ficam as tomadas e se há coifa ou espaço para ela.",
          "Se a instalação elétrica comporta o equipamento que você pretende usar."
        ],
        callout: null
      },
      {
        titulo: "O que os prédios da Marins informam",
        paragrafos: [
          "Nos dados da Marins Engenharia, as cozinhas dos edifícios Trivoli, Trento e Ferretto são descritas com cooktop elétrico Tramontina. A foto deste texto mostra a cozinha do Edifício Ferretto, na Rua Riachuelo, 907, com cooktop, coifa e balcão americano.",
          "O Edifício Turim, na Rua São Joaquim, 1885, é descrito com cozinha com gás encanado. Esses edifícios já estão vendidos. Hoje, o único empreendimento com apartamentos à venda é o Edifício Trentino, na Rua Padre Teixeira, 1456, cuja descrição fala apenas em cozinha. Para saber como é a cozinha e quais equipamentos acompanham o apartamento, fale com o time de vendas."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Cooktop elétrico e fogão lado a lado",
      colunas: ["Ponto", "Cooktop elétrico", "Fogão"],
      linhas: [
        ["Fonte de energia", "Energia elétrica", "Em geral, gás"],
        ["Instalação", "Embutido na bancada", "Equipamento independente"],
        ["Limpeza", "Superfície lisa", "Trempe e queimadores removíveis"],
        ["Espaço", "Libera a área abaixo da bancada", "Ocupa um vão no chão"],
        ["O que confirmar", "Ponto elétrico e recorte da bancada", "Ponto de gás e ventilação"]
      ],
      destaque: null
    },
    faq: [
      { p: "Cooktop elétrico é melhor que fogão?",
        r: "Depende da rotina. O cooktop tem limpeza simples e libera espaço, e o fogão permite cozinhar com chama e costuma incluir forno. Pese o que você mais usa." },
      { p: "Posso trocar o cooktop por um fogão a gás?",
        r: "Pode exigir ponto de gás, adaptação da cozinha e autorização do condomínio. Consulte o regimento e um profissional habilitado antes de mudar." },
      { p: "Preciso de coifa com cooktop elétrico?",
        r: "A cozinha precisa de um jeito de tirar calor e cheiro. Confira se o apartamento tem coifa ou espaço para instalá-la." },
      { p: "Qualquer panela serve no cooktop elétrico?",
        r: "Nem sempre. Siga as orientações do fabricante do equipamento sobre o tipo e o tamanho das panelas." },
      { p: "Posso falar com a Marins sobre o Trentino?",
        r: "Sim. O time de vendas responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos e as plantas disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "animais-de-estimacao-condominio-sao-carlos",
    data: "7 de dezembro de 2026",
    foto: "assets/img/blog/animais-estimacao-condominio.jpg",
    fotoMini: "assets/img/blog/animais-estimacao-condominio.jpg",
    alt: "Hall de prédio da Marins Engenharia com painel ripado de madeira, espelho orgânico, mesa lateral, duas poltronas e plantas",
    titulo: "Animais de estimação em condomínio em São Carlos",
    resumo: "Como as regras do condomínio tratam cães e gatos, o que conferir antes de comprar e como manter a boa convivência nas áreas comuns.",
    seo: {
      kw: "animais de estimação em condomínio em São Carlos",
      meta: "Animais de estimação em condomínio em São Carlos: onde ficam as regras, o que conferir antes de comprar e como manter a convivência nas áreas comuns.",
      categoria: "Vida no condomínio",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 7 de dezembro de 2026"
    },
    resumoRapido: "Quem tem cão ou gato precisa conferir as regras do prédio antes de comprar. Elas ficam na convenção e no regimento interno e costumam tratar de circulação nas áreas comuns, uso do elevador, limpeza e barulho. Ler esses documentos e conversar com a administração evita surpresas depois da mudança.",
    intro: "Para muita gente, o animal de estimação faz parte da família, e o apartamento precisa ser bom para ele também. Este texto explica, de forma geral, onde estão as regras sobre animais em um condomínio, o que perguntar antes de comprar e como manter a convivência com os vizinhos.",
    secoes: [
      {
        titulo: "Onde ficam as regras",
        paragrafos: [
          "As regras de um condomínio estão na convenção e no regimento interno. A convenção define as bases da vida no prédio. O regimento detalha o dia a dia, como horários, uso das áreas comuns e conduta dos moradores.",
          "Cada prédio tem os seus documentos, e eles podem ser diferentes entre si. Por isso, não vale supor que a regra de um edifício vale para outro."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Peça uma cópia da convenção e do regimento interno antes de fechar a compra e leia a parte sobre animais." }
      },
      {
        titulo: "O que as regras costumam tratar",
        paragrafos: [
          "Os pontos abaixo aparecem com frequência nos regimentos, mas o que vale é o texto do seu prédio."
        ],
        bullets: [
          "Como o animal circula nas áreas comuns, por exemplo, no colo ou na guia.",
          "Se há elevador ou entrada preferencial para quem está com animal.",
          "Quem recolhe e limpa a sujeira que o animal deixar em área comum.",
          "O que fazer com latidos e barulho, principalmente à noite.",
          "Se existe limite para o porte ou para o número de animais."
        ],
        callout: null
      },
      {
        titulo: "O que conferir no apartamento",
        paragrafos: [
          "Além das regras, o espaço também conta. Veja se o apartamento tem lugar para a caminha, a comida e a água, e como é o piso, que pode ser mais ou menos escorregadio.",
          "Se há varanda ou sacada, confira o fechamento e o guarda-corpo. Gatos e cães pequenos podem exigir proteção extra, e qualquer instalação precisa seguir o que o condomínio permite."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Convivência com os vizinhos",
        paragrafos: [
          "Boa parte dos conflitos vem de barulho e de sujeira. O tutor é responsável pelo animal e por tudo o que ele causar nas áreas comuns.",
          "Quando surgir uma queixa, o caminho mais simples é conversar com o vizinho e, se não resolver, levar o assunto à administração. Ela segue o que o regimento prevê."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que perguntar antes de comprar",
        paragrafos: [
          "Leve a lista abaixo para a conversa com a construtora ou com a administração do prédio."
        ],
        bullets: [
          "O que a convenção e o regimento dizem sobre animais.",
          "Se há restrição de porte, espécie ou quantidade.",
          "Por onde o animal pode circular e quais áreas são proibidas.",
          "Como o condomínio trata reclamações de barulho.",
          "Se há espaço externo próximo para passear com o animal."
        ],
        callout: null
      },
      {
        titulo: "O que a Marins informa",
        paragrafos: [
          "Os dados da Marins Engenharia não trazem as regras sobre animais de nenhum prédio. Essas regras ficam na convenção e no regimento interno de cada condomínio.",
          "A foto deste texto mostra um hall de prédio da Marins. Hoje, o único empreendimento com apartamentos à venda é o Edifício Trentino, na Rua Padre Teixeira, 1456, com unidades de 2 dormitórios (1 suíte) e 64,52 m². Para saber das regras do condomínio, fale com o time de vendas."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Animais em condomínio: o que verificar",
      colunas: ["Ponto", "O que conferir", "Onde buscar"],
      linhas: [
        ["Regras gerais", "O que é permitido e o que é proibido", "Convenção e regimento interno"],
        ["Áreas comuns", "Como o animal circula e quem limpa", "Regimento interno"],
        ["Barulho", "Como o condomínio trata as queixas", "Regimento e administração"],
        ["Apartamento", "Piso, espaço e proteção da sacada", "Visita ao imóvel"],
        ["Passeio", "Espaço próximo para caminhar", "Visita à região"]
      ],
      destaque: null
    },
    faq: [
      { p: "O condomínio pode proibir animais?",
        r: "As regras constam na convenção e no regimento interno do prédio. Leia esses documentos antes de comprar e, em caso de dúvida, consulte um profissional de confiança." },
      { p: "Posso circular com meu animal nas áreas comuns?",
        r: "Em geral, o regimento define como. Muitos pedem guia ou colo e o uso de determinado elevador. Confirme no texto do seu prédio." },
      { p: "Quem limpa a sujeira do animal em área comum?",
        r: "Em regra, o tutor. O regimento interno costuma tratar do assunto." },
      { p: "E se o animal incomodar os vizinhos com barulho?",
        r: "Comece pela conversa. Se não resolver, leve o caso à administração, que age conforme o regimento." },
      { p: "Posso falar com a Marins sobre o Trentino?",
        r: "Sim. O time de vendas responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos e as plantas disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "primeiro-imovel-por-onde-comecar-sao-carlos",
    data: "4 de dezembro de 2026",
    foto: "assets/img/blog/primeiro-imovel-por-onde-comecar.webp",
    fotoMini: "assets/img/blog/primeiro-imovel-por-onde-comecar-mini.webp",
    alt: "Entrada do Edifício Turim, da Marins Engenharia, à noite, com letreiro iluminado sobre parede de tijolinho, interfone e jardim na calçada",
    titulo: "Primeiro imóvel em São Carlos: por onde começar",
    resumo: "Um roteiro simples para quem vai comprar o primeiro apartamento: orçamento, necessidades, localização, documentos e visita.",
    seo: {
      kw: "primeiro imóvel em São Carlos",
      meta: "Primeiro imóvel em São Carlos: por onde começar, do orçamento e da escolha da localização até os documentos e a visita ao apartamento.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 4 de dezembro de 2026"
    },
    resumoRapido: "Para comprar o primeiro imóvel, comece pelo orçamento e pelo que você realmente precisa no dia a dia. Depois defina a região, compare opções, visite com calma e confira os documentos antes de assinar. Ir em etapas evita decidir por impulso e deixa claro o que cabe no seu bolso.",
    intro: "Comprar o primeiro imóvel traz muitas dúvidas ao mesmo tempo. Este texto organiza o caminho em etapas, da conta do orçamento à visita ao apartamento, sem prometer valor, prazo ou retorno. A ideia é que você saiba o que decidir primeiro e o que perguntar em cada fase.",
    secoes: [
      {
        titulo: "Comece pelo orçamento",
        paragrafos: [
          "Antes de olhar anúncios, some quanto você tem para dar de entrada e quanto pode pagar por mês sem apertar as outras contas. Lembre que o preço do imóvel não é o único gasto da compra.",
          "Considere também o que vem depois da assinatura: despesas de documentação, taxa de condomínio, mudança e a mobília."
        ],
        bullets: [
          "Valor disponível para a entrada.",
          "Parcela mensal que cabe no orçamento.",
          "Custos de documentação e registro.",
          "Condomínio e contas da casa.",
          "Mudança e móveis."
        ],
        callout: null
      },
      {
        titulo: "Liste o que você precisa e o que é desejo",
        paragrafos: [
          "Separe o que é indispensável do que seria bom ter. Número de dormitórios, vaga de garagem, suíte e varanda mudam o preço e o tamanho do apartamento.",
          "Pense também no futuro próximo. Se a ideia é morar pouco tempo e revender, ou alugar mais tarde, isso pesa na escolha da planta."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Para ajudar nessa lista, veja os textos sobre suíte ou dormitório simples na hora de revender e sobre como ler uma planta." }
      },
      {
        titulo: "Escolha a região com a sua rotina em mente",
        paragrafos: [
          "A localização define o tempo de deslocamento, o barulho e o que você tem a pé. Pense no caminho até o trabalho ou a faculdade, em mercado, farmácia e transporte.",
          "Vá ao local em horários diferentes, inclusive à noite, para ver como a rua funciona fora do horário comercial."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Entenda como será o pagamento",
        paragrafos: [
          "Muitas pessoas compram com parte à vista e parte financiada. Se for financiar, o banco faz a análise de crédito e a avaliação do imóvel, e as condições variam de acordo com a instituição.",
          "Peça a simulação por escrito e compare o valor total pago ao final, não só a parcela."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Confira os documentos",
        paragrafos: [
          "Antes de assinar, peça os documentos do imóvel e do vendedor e leia o contrato com calma. Em caso de dúvida, vale consultar um profissional de confiança.",
          "O processo costuma passar por escritura e registro em cartório, e a compra só se completa nessa etapa."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Veja também os textos sobre escritura e registro em cartório e sobre os documentos para comprar apartamento em São Carlos." }
      },
      {
        titulo: "Visite e confira o apartamento",
        paragrafos: [
          "Na visita, olhe o que as fotos não mostram: ventilação, luz, barulho, estado das áreas comuns e organização do prédio."
        ],
        bullets: [
          "Visite em mais de um horário.",
          "Abra janelas e torneiras e confira os acabamentos.",
          "Veja garagem, hall e áreas comuns.",
          "Pergunte o valor do condomínio e o que ele cobre.",
          "Anote as dúvidas e peça as respostas por escrito."
        ],
        callout: null
      },
      {
        titulo: "O que a Marins informa",
        paragrafos: [
          "Segundo os dados da Marins Engenharia, a empresa atua há 25 anos em São Carlos e incorpora e constrói prédios residenciais. O único empreendimento com apartamentos à venda hoje é o Edifício Trentino, na Rua Padre Teixeira, 1456, com unidades de 2 dormitórios (1 suíte) e 64,52 m².",
          "A foto que abre este texto mostra a entrada do Edifício Turim, na Rua São Joaquim, 1885. Valores e condições do Trentino devem ser consultados com o time de vendas."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Etapas para comprar o primeiro imóvel",
      colunas: ["Etapa", "O que fazer", "Pergunta-chave"],
      linhas: [
        ["Orçamento", "Somar entrada, parcela e custos extras", "Quanto posso pagar por mês?"],
        ["Necessidades", "Listar o indispensável e o desejável", "O que não pode faltar?"],
        ["Região", "Testar o trajeto e a rua em horários diferentes", "A rotina funciona aqui?"],
        ["Pagamento", "Pedir simulação por escrito", "Quanto pago no total?"],
        ["Documentos", "Ler o contrato e conferir a papelada", "Está tudo regular?"]
      ],
      destaque: null
    },
    faq: [
      { p: "Por onde começar a comprar o primeiro imóvel?",
        r: "Pelo orçamento: defina a entrada e a parcela mensal que cabem na sua vida. Depois liste o que você precisa e escolha a região." },
      { p: "Preciso financiar para comprar?",
        r: "Não necessariamente. Muitas pessoas combinam recursos próprios com financiamento, e outras pagam de outras formas. Peça as condições por escrito e compare." },
      { p: "Quais custos existem além do preço do imóvel?",
        r: "Em geral há despesas de documentação e registro, condomínio, mudança e móveis. Confirme cada uma antes de fechar." },
      { p: "Vale a pena visitar mais de uma vez?",
        r: "Sim. Ver o apartamento e a rua em horários diferentes mostra luz, barulho e movimento que uma única visita pode esconder." },
      { p: "Como falar com a Marins sobre o Trentino?",
        r: "Pelo WhatsApp de vendas (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Visite o Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para agendar uma visita aos apartamentos disponíveis em São Carlos."
    },
    fontes: []
  },
  {
    id: "insolacao-face-apartamento-sao-carlos",
    data: "2 de dezembro de 2026",
    foto: "assets/img/blog/insolacao-face-apartamento.webp",
    fotoMini: "assets/img/blog/insolacao-face-apartamento-mini.webp",
    alt: "Garagem do Edifício Trentino, da Marins Engenharia, com sol e sombra projetados no piso de bloco intertravado e janelas da fachada ao fundo",
    titulo: "Insolação e face do apartamento: o que conferir antes de comprar",
    resumo: "Como o sol entra no apartamento ao longo do dia, o que a face da unidade muda em luz e calor e como conferir isso na visita.",
    seo: {
      kw: "insolação do apartamento em São Carlos",
      meta: "Insolação do apartamento em São Carlos: como a face da unidade muda a luz, o calor e o conforto ao longo do dia, e o que conferir na visita.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 2 de dezembro de 2026"
    },
    resumoRapido: "Insolação é a quantidade de sol que entra no apartamento ao longo do dia. Ela depende da face para onde a sala, os quartos e a sacada estão voltados, e também dos prédios vizinhos. Não existe face certa para todo mundo: o que importa é combinar a luz e o calor com a sua rotina, e conferir na visita, em horários diferentes.",
    intro: "Duas unidades do mesmo prédio podem ter luz e temperatura bem diferentes, só porque olham para lados opostos. Este texto explica o que é insolação, o que a face do apartamento muda no dia a dia e como conferir isso antes de comprar, sem tratar nenhuma face como a melhor em todos os casos.",
    secoes: [
      {
        titulo: "O que é insolação e o que é face",
        paragrafos: [
          "A face é o lado para onde as janelas e a sacada estão voltadas. A insolação é o quanto de sol direto cada ambiente recebe, e em que horário. Uma coisa leva à outra: a face define, em boa parte, quando o sol entra.",
          "No Brasil, o sol nasce a leste e se põe a oeste. Por isso, ambientes voltados para o leste costumam receber sol de manhã, e os voltados para o oeste recebem sol à tarde, justamente quando o dia está mais quente."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Sol da manhã e sol da tarde",
        paragrafos: [
          "O sol da manhã costuma ser mais ameno e ajuda a clarear a casa cedo. O sol da tarde tende a esquentar mais o ambiente, principalmente no verão. Para quem passa o dia fora, isso pode importar menos. Para quem trabalha em casa ou chega à tarde, pesa mais."
        ],
        bullets: [
          "Quarto com sol da manhã: acorda mais cedo com a claridade, a menos que a cortina segure.",
          "Sala e sacada com sol da tarde: podem esquentar mais no fim do dia.",
          "Ambiente sem sol direto: tende a ser mais fresco, mas pode pedir luz acesa durante o dia."
        ],
        callout: null
      },
      {
        titulo: "Luz natural, calor e conta de luz",
        paragrafos: [
          "Mais sol significa mais luz natural, o que reduz a necessidade de lâmpada acesa durante o dia. Em compensação, ambientes muito expostos podem esquentar e pedir ventilador ou ar-condicionado. Já os pouco ensolarados podem acumular umidade se a ventilação for fraca.",
          "Não há como prever a conta de luz de uma unidade só pela face. O que dá para fazer é observar como o ambiente se comporta ao longo do dia."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que os prédios vizinhos mudam",
        paragrafos: [
          "A face é só metade da conta. Um prédio vizinho mais alto, uma árvore grande ou a própria sombra do edifício podem bloquear o sol em certos horários, principalmente nos andares mais baixos. Um andar acima, a mesma face pode receber bem mais luz.",
          "É por isso que a escolha do andar e a da face andam juntas."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Para o efeito do andar em barulho, vista e ventilação, veja o texto sobre como escolher o andar do apartamento em São Carlos." }
      },
      {
        titulo: "Como conferir na visita",
        paragrafos: [
          "Uma visita só ao meio-dia mostra uma parte da história. Se puder, volte em outro horário."
        ],
        bullets: [
          "Visite de manhã e no fim da tarde e compare a luz em cada ambiente.",
          "Veja para onde a janela da sala, a dos quartos e a sacada estão voltadas.",
          "Observe se algum prédio ou árvore bloqueia o sol em algum horário.",
          "Confira se as janelas abrem o suficiente para ventilar o ambiente.",
          "Pergunte se a sacada tem vidro, cortina ou outra proteção contra o sol forte.",
          "Use a bússola do celular para anotar a face de cada ambiente."
        ],
        callout: null
      },
      {
        titulo: "O que a Marins informa",
        paragrafos: [
          "Os dados da Marins Engenharia não informam a face solar das unidades. Por isso, este texto não afirma quais apartamentos recebem sol de manhã ou à tarde.",
          "Segundo esses dados, o Edifício Trentino, na Rua Padre Teixeira, 1456, tem apartamentos de 2 dormitórios (1 suíte), sala dois ambientes e varanda gourmet. A foto que abre este texto mostra a garagem do prédio, com a luz do sol e a sombra do edifício sobre o piso. Para saber como o sol entra em cada unidade, o caminho é visitar o prédio com o time de vendas."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Sol da manhã e sol da tarde em geral",
      colunas: ["Ponto", "Sol da manhã", "Sol da tarde"],
      linhas: [
        ["Temperatura", "Em geral mais amena", "Tende a esquentar mais"],
        ["Luz natural", "Clareia a casa cedo", "Ilumina até o fim do dia"],
        ["Para quem pesa mais", "Quem acorda cedo", "Quem trabalha em casa ou chega à tarde"],
        ["O que conferir", "Cortina no quarto", "Proteção na sala e na sacada"]
      ],
      destaque: null
    },
    faq: [
      { p: "Existe uma face melhor para o apartamento?",
        r: "Não. Depende da rotina, do clima que você prefere dentro de casa e do que há ao redor do prédio. O mais seguro é conferir na visita." },
      { p: "O sol da tarde esquenta mais o apartamento?",
        r: "Em geral, sim, porque chega depois de o dia já ter esquentado. O efeito varia com o tamanho das janelas, a ventilação e a proteção da sacada." },
      { p: "O andar muda a insolação?",
        r: "Pode mudar. Em andares mais baixos, prédios vizinhos e árvores bloqueiam o sol com mais frequência. Visite em horários diferentes para conferir." },
      { p: "Como descobrir a face de um apartamento?",
        r: "Peça a implantação do prédio ao time de vendas e use a bússola do celular na visita para ver para onde cada janela está voltada." },
      { p: "A Marins informa a face das unidades do Trentino?",
        r: "Os dados da Marins Engenharia não trazem essa informação. Para saber como o sol entra em cada apartamento, fale com o time de vendas pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Visite o Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para agendar uma visita aos apartamentos disponíveis em São Carlos."
    },
    fontes: []
  },
  {
    id: "como-escolher-andar-apartamento-sao-carlos",
    data: "30 de novembro de 2026",
    foto: "assets/img/blog/como-escolher-andar-apartamento.webp",
    fotoMini: "assets/img/blog/como-escolher-andar-apartamento-mini.webp",
    alt: "Entrada do Edifício Trentino, na Rua Padre Teixeira, 1456, com caixas de correio, portão da garagem e canteiro de plantas na calçada",
    titulo: "Como escolher o andar do apartamento em São Carlos",
    resumo: "Andar baixo ou alto: o que muda em barulho, vista, ventilação, elevador e rotina, e o que conferir na visita antes de escolher.",
    seo: {
      kw: "como escolher o andar do apartamento em São Carlos",
      meta: "Como escolher o andar do apartamento em São Carlos: barulho, vista, ventilação, elevador e o que conferir na visita antes de decidir a compra.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 30 de novembro de 2026"
    },
    resumoRapido: "Não existe andar certo para todo mundo. Andares baixos costumam ter acesso mais rápido e mais ruído da rua. Andares altos costumam ter mais vista e ventilação, mas dependem do elevador. O melhor caminho é visitar, conferir a unidade e pesar o que importa na sua rotina.",
    intro: "Ao comprar um apartamento, o andar entra na conversa quase sempre. Há quem prefira estar perto do chão e há quem queira vista. Este texto explica o que costuma mudar de um andar para outro e o que conferir na visita, sem tratar nenhuma escolha como a melhor em todos os casos.",
    secoes: [
      {
        titulo: "O que costuma mudar de um andar para outro",
        paragrafos: [
          "Em geral, o andar influencia quatro pontos: o barulho que chega da rua, a vista, a ventilação e a rotina de subir e descer. Cada prédio e cada rua se comportam de um jeito, por isso a regra vale como ponto de partida, não como garantia."
        ],
        bullets: [
          "Barulho: andares baixos ficam mais próximos do trânsito e da calçada.",
          "Vista: andares altos tendem a ter horizonte mais aberto.",
          "Ventilação e luz: dependem da face da unidade e dos prédios vizinhos.",
          "Acesso: andares baixos facilitam a chegada, e os altos dependem mais do elevador."
        ],
        callout: null
      },
      {
        titulo: "Andar baixo: quando faz sentido",
        paragrafos: [
          "Quem tem criança pequena, idoso em casa ou muita carga para subir costuma valorizar o acesso rápido. Em caso de pane no elevador, subir poucos lances pesa menos.",
          "Em compensação, vale prestar atenção ao ruído da rua e à privacidade, já que janelas e sacada ficam mais próximas de quem passa."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Andar alto: quando faz sentido",
        paragrafos: [
          "Quem busca vista aberta, mais silêncio e mais privacidade costuma preferir os andares de cima. A ventilação também tende a ser melhor quando nada bloqueia as janelas.",
          "O ponto de atenção é a dependência do elevador. Vale conferir a manutenção do equipamento e como o condomínio lida com paradas para reparo."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "O custo e a rotina do elevador estão no texto sobre manutenção e custo do elevador em prédio em São Carlos." }
      },
      {
        titulo: "O que conferir na visita",
        paragrafos: [
          "Nenhuma regra substitui a visita. Se possível, vá em horários diferentes do dia."
        ],
        bullets: [
          "Ruído da rua com a janela aberta e com a janela fechada.",
          "Para onde a janela e a sacada estão voltadas e quando o sol entra.",
          "O que aparece da janela: outros prédios, telhados, árvores ou o horizonte.",
          "Distância até o elevador, a escada e o apartamento vizinho.",
          "Se a unidade fica sobre a garagem, o hall ou a área comum.",
          "Quanto tempo leva entre a garagem e a porta do apartamento."
        ],
        callout: null
      },
      {
        titulo: "Andar e revenda",
        paragrafos: [
          "Para quem pensa em revender ou alugar no futuro, vale lembrar que cada comprador tem uma preferência. Alguns procuram andares altos, outros priorizam o acesso. Escolher pelo que combina com a sua rotina costuma ser mais seguro do que tentar adivinhar o gosto de quem virá depois.",
          "Não há como prometer que um andar valorize mais do que outro. Compare o que está à venda no mesmo prédio e converse com o time de vendas."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que a Marins informa",
        paragrafos: [
          "Segundo os dados da Marins Engenharia, o Edifício Trentino, na Rua Padre Teixeira, 1456, tem 1 torre com 24 apartamentos. Os apartamentos disponíveis para venda estão no 1º, 2º, 4º e 6º andares.",
          "A foto que abre este texto mostra a entrada do Trentino. Para saber o que cada unidade oferece em vista, barulho e posição, o caminho é visitar o prédio com o time de vendas."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Entre os edifícios da Marins, o Trentino é o que tem apartamentos à venda atualmente." }
      }
    ],
    tabela: {
      titulo: "Andar baixo e andar alto em geral",
      colunas: ["Ponto", "Andar baixo", "Andar alto"],
      linhas: [
        ["Ruído da rua", "Tende a chegar mais", "Tende a chegar menos"],
        ["Vista", "Mais próxima do nível da rua", "Em geral mais aberta"],
        ["Acesso", "Mais rápido, menos dependente do elevador", "Depende mais do elevador"],
        ["O que conferir", "Privacidade e ruído", "Manutenção do elevador e ventilação"]
      ],
      destaque: null
    },
    faq: [
      { p: "Andar alto é sempre melhor?",
        r: "Não. Depende da rotina. Quem prioriza acesso rápido pode preferir andares baixos, e quem busca vista e silêncio costuma preferir os altos." },
      { p: "O andar muda o barulho dentro do apartamento?",
        r: "Em geral, andares baixos recebem mais ruído da rua. Mas a rua, a janela e o projeto também pesam, então vale testar na visita." },
      { p: "O andar interfere na luz e na ventilação?",
        r: "Pode interferir, junto com a face da unidade e os prédios vizinhos. Visite em horários diferentes para conferir." },
      { p: "Um andar valoriza mais na revenda?",
        r: "Não há como garantir. A preferência varia de comprador para comprador, e o melhor critério é a sua própria rotina." },
      { p: "Quais andares têm apartamentos à venda no Trentino?",
        r: "Segundo os dados da Marins Engenharia, há unidades no 1º, 2º, 4º e 6º andares. Para confirmar a disponibilidade, fale com o time de vendas pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Visite o Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para agendar uma visita aos apartamentos disponíveis em São Carlos."
    },
    fontes: []
  },
  {
    id: "sacada-envidracada-sao-carlos",
    data: "27 de novembro de 2026",
    foto: "assets/img/blog/sacada-envidracada-fachada-edificio.jpg",
    fotoMini: "assets/img/blog/sacada-envidracada-fachada-edificio.jpg",
    alt: "Fachada do Edifício Trieste, da Marins Engenharia, na Rua Padre Teixeira, com sacadas envidraçadas empilhadas sob céu azul",
    titulo: "Sacada envidraçada em apartamento em São Carlos",
    resumo: "O que muda no uso do apartamento com a sacada envidraçada: conforto, limpeza, regras do condomínio e o que conferir antes de comprar.",
    seo: {
      kw: "sacada envidraçada em apartamento em São Carlos",
      meta: "Sacada envidraçada em apartamento em São Carlos: o que muda no uso, na limpeza e nas regras do condomínio, e o que conferir antes de comprar o imóvel.",
      categoria: "Plantas e acabamento",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 27 de novembro de 2026"
    },
    resumoRapido: "A sacada envidraçada protege o espaço de vento e chuva e permite usá-lo em mais dias do ano. Em troca, exige limpeza do vidro e atenção às regras do condomínio, que costumam definir o padrão da fachada. Antes de comprar, confira se o vidro já vem instalado, o que a convenção diz sobre alterações e como a sacada se encaixa no uso que você imagina.",
    intro: "Quem olha a fachada de um prédio em São Carlos vê, em muitos deles, sacadas fechadas com vidro. A escolha muda o uso do espaço e a rotina de manutenção. Este texto explica, de forma geral, o que a sacada envidraçada oferece, o que ela pede de quem mora e o que conferir antes de comprar.",
    secoes: [
      {
        titulo: "O que é a sacada envidraçada",
        paragrafos: [
          "É a sacada fechada com painéis de vidro, em vez de aberta apenas com guarda-corpo. O vidro cobre o vão e forma um espaço protegido, ligado à sala ou ao dormitório.",
          "Há sistemas diferentes de envidraçamento. Alguns recolhem os painéis para abrir a sacada por completo e outros têm folhas fixas e folhas móveis. O desenho muda a ventilação e a limpeza."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que muda no uso do dia a dia",
        paragrafos: [
          "Com o vidro fechado, o morador ocupa a sacada mesmo com vento ou chuva fina. Ela pode servir como canto de leitura, de refeição ou de descanso, sem depender do tempo.",
          "O vidro também ajuda a reduzir poeira e parte do ruído da rua. O efeito depende do tipo de vidro, da vedação e da posição do prédio, por isso vale testar no local."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Sol, calor e ventilação",
        paragrafos: [
          "Uma sacada fechada pode esquentar quando recebe sol forte. Se o sistema permite abrir os painéis, a ventilação melhora e o calor sai mais rápido.",
          "Na visita, observe a face do apartamento e o horário. Uma sacada voltada ao sol da tarde se comporta de outro jeito que uma voltada ao sol da manhã."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Visite o apartamento em mais de um horário, quando possível, para ver como o sol entra na sacada." }
      },
      {
        titulo: "Limpeza e manutenção",
        paragrafos: [
          "O vidro precisa de limpeza regular, por dentro e por fora. A parte externa nem sempre é fácil de alcançar, e isso varia conforme o sistema instalado.",
          "As borrachas e os trilhos também pedem cuidado, porque acumulam poeira. Pergunte quem faz a manutenção desse conjunto e como ela é combinada."
        ],
        bullets: [
          "Limpeza interna e externa do vidro.",
          "Conservação de trilhos, roldanas e borrachas de vedação.",
          "Verificação de folgas e travas.",
          "Cuidado com objetos pesados apoiados nos painéis."
        ],
        callout: null
      },
      {
        titulo: "Regras do condomínio",
        paragrafos: [
          "A sacada é visível da rua, por isso muitos condomínios definem o padrão do fechamento: cor da esquadria, tipo de vidro e modelo. A convenção e o regimento interno dizem o que é permitido.",
          "Se a sacada ainda não tem vidro, consulte essas regras antes de contratar qualquer serviço. Mudar a fachada sem autorização pode gerar problema com o condomínio."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que conferir antes de comprar",
        paragrafos: [
          "Na visita, olhe a sacada com atenção e leve as perguntas abaixo para a conversa com a construtora ou a administração."
        ],
        bullets: [
          "Se o vidro já vem instalado ou se ficará por conta do morador.",
          "Qual é o padrão de fechamento definido para o prédio.",
          "Como o sistema abre e como se limpa o lado de fora.",
          "O que a convenção diz sobre alterações na fachada.",
          "Se a sacada se liga à sala ou ao dormitório e como isso afeta a planta.",
          "Se há espaço para móveis, sem prejudicar a passagem."
        ],
        callout: null
      },
      {
        titulo: "O que a Marins informa",
        paragrafos: [
          "Nas descrições dos edifícios Turim, Trieste, Trivoli e Trento, a Marins Engenharia informa sacada com vidro na fachada. A foto deste texto mostra o Edifício Trieste, na Rua Padre Teixeira.",
          "Cada edifício tem uma página com fotos, plantas, metragem e localização. Para detalhes de um apartamento específico, o caminho é falar com o time de vendas."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Sacada envidraçada e sacada aberta lado a lado",
      colunas: ["Ponto", "Sacada envidraçada", "Sacada aberta"],
      linhas: [
        ["Uso com chuva e vento", "Em geral, o espaço continua utilizável", "Fica exposta ao tempo"],
        ["Limpeza", "Inclui vidro, trilhos e borrachas", "Inclui piso e guarda-corpo"],
        ["Ventilação", "Depende de o sistema abrir", "Total, sem barreira"],
        ["Fachada", "Segue o padrão definido pelo condomínio", "Segue o padrão original do prédio"],
        ["Ponto de atenção", "Calor com sol forte e manutenção do conjunto", "Poeira e exposição de móveis"]
      ],
      destaque: null
    },
    faq: [
      { p: "Posso envidraçar a sacada por conta própria?",
        r: "Depende das regras do condomínio. A convenção e o regimento interno costumam definir o padrão do fechamento. Consulte esses documentos e a administração antes de contratar o serviço." },
      { p: "A sacada envidraçada deixa o apartamento mais quente?",
        r: "Pode deixar, quando recebe sol forte e o sistema não abre bem. A face do apartamento e o tipo de vidro fazem diferença. Vale visitar em horários diferentes." },
      { p: "Quem limpa o vidro por fora?",
        r: "Isso varia conforme o sistema instalado e o que o condomínio permite. Pergunte à administração como a limpeza externa costuma ser feita no prédio." },
      { p: "A sacada envidraçada conta na metragem do apartamento?",
        r: "A forma de medir a sacada consta na planta e no memorial do imóvel. Peça à construtora que explique, e veja também o texto sobre área útil e área total." },
      { p: "Posso falar com a Marins sobre um apartamento?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos e as plantas disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "area-de-lazer-custo-condominio-sao-carlos",
    data: "25 de novembro de 2026",
    foto: "assets/img/blog/area-lazer-custo-condominio.webp",
    fotoMini: "assets/img/blog/area-lazer-custo-condominio-mini.webp",
    alt: "Hall de um andar do Edifício Trentino, da Marins Engenharia, com porta do elevador, duas portas de apartamento e porta corta-fogo ao fundo",
    titulo: "Área de lazer vale o custo do condomínio em São Carlos?",
    resumo: "Como pensar na área de lazer de um prédio: o que ela custa para manter, quem usa de verdade e o que perguntar antes de comprar um apartamento.",
    seo: {
      kw: "área de lazer e custo de condomínio em São Carlos",
      meta: "Área de lazer e custo de condomínio em São Carlos: como a manutenção entra na taxa, quem usa de fato e o que perguntar antes de comprar um apartamento.",
      categoria: "Morar em condomínio",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 25 de novembro de 2026"
    },
    resumoRapido: "Toda área comum tem custo de manutenção, limpeza e consumo, e esse custo é dividido entre os moradores na taxa de condomínio. Uma área de lazer vale a pena quando será usada com frequência pelas pessoas que vão morar no apartamento. Se ela fica parada, o morador paga por algo que não usa. Antes de comprar, compare o uso que você pretende fazer com o que a taxa embute.",
    intro: "Piscina, salão de festas, churrasqueira e academia aparecem com destaque nos anúncios de apartamento. Mas cada espaço desses precisa de limpeza, reparo e, às vezes, de funcionário. Este texto explica, de forma geral, como a área de lazer chega à taxa de condomínio e como avaliar se ela faz sentido para o seu dia a dia.",
    secoes: [
      {
        titulo: "O que é área de lazer em um condomínio",
        paragrafos: [
          "Área de lazer é qualquer espaço comum pensado para descanso, convivência ou atividade física. Os mais comuns são salão de festas, churrasqueira, espaço gourmet, playground, quadra, academia e piscina.",
          "Cada prédio tem a sua combinação. Nem todo edifício residencial oferece esses espaços, e a presença deles muda bastante o perfil do condomínio."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Como ela entra no custo mensal",
        paragrafos: [
          "As despesas das áreas comuns são rateadas entre as unidades e cobradas na taxa mensal. O morador que não usa o espaço também contribui, porque o rateio costuma seguir o que está definido na convenção do condomínio.",
          "Quanto mais espaços e equipamentos, em geral maior a lista de gastos a cobrir. O valor exato depende de cada prédio e deve ser confirmado com a administração."
        ],
        bullets: [
          "Limpeza e conservação do espaço.",
          "Manutenção de equipamentos, mobiliário e instalações.",
          "Consumo de água e energia.",
          "Pessoal, quando o espaço exige funcionário.",
          "Seguro e reparos de maior porte, pagos com a reserva do condomínio."
        ],
        callout: { tipo: "info", texto: "Peça a previsão orçamentária do condomínio. Ela mostra quanto da taxa vai para cada tipo de despesa." }
      },
      {
        titulo: "Quando a área de lazer compensa",
        paragrafos: [
          "Ela compensa quando a rotina de quem vai morar combina com o espaço. Uma família que recebe parentes aos fins de semana pode usar o salão de festas com frequência. Quem treina todos os dias pode economizar com uma academia no prédio.",
          "Também conta a praticidade. Ter o espaço no mesmo prédio evita deslocamento e custo de aluguel de espaço externo, o que pesa para algumas pessoas e não pesa para outras."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Quando ela pesa sem ser usada",
        paragrafos: [
          "Para quem passa o dia fora, viaja com frequência ou prefere sair para lazer, um espaço comum pode ficar sem uso. Mesmo assim, ele continua gerando despesa.",
          "Outro ponto é o uso real dos vizinhos. Se poucos moradores frequentam o espaço, o custo por pessoa que usa é maior do que parece."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Regras de uso e convivência",
        paragrafos: [
          "Áreas de lazer costumam ter regimento próprio: horários, reserva, limite de convidados e responsabilidade por danos. Algumas têm taxa de uso à parte, cobrada de quem reserva.",
          "Leia o regimento interno antes de comprar. Ele mostra se o espaço atende ao uso que você imagina e como os moradores dividem a agenda."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que perguntar antes de comprar",
        paragrafos: [
          "Na visita, peça para ver os espaços comuns, o estado de conservação e os documentos do condomínio. Depois, converse com a administração ou com moradores."
        ],
        bullets: [
          "Quais espaços de lazer existem e quais estão em funcionamento.",
          "Quanto da taxa mensal cobre a manutenção desses espaços.",
          "Se há reserva para reparos e como ela é usada.",
          "Como funciona a reserva e se existe cobrança por uso.",
          "Quais são os horários e as regras de convivência.",
          "Se o espaço costuma ser usado ou fica parado na maior parte do tempo."
        ],
        callout: null
      },
      {
        titulo: "O que a Marins informa",
        paragrafos: [
          "Cada edifício da Marins Engenharia tem uma página com fotos, plantas, metragem e localização. Para saber quais áreas comuns um prédio específico oferece e como elas funcionam, o caminho é falar com o time de vendas."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Prédio com área de lazer e prédio sem área de lazer",
      colunas: ["Ponto", "Com área de lazer", "Sem área de lazer"],
      linhas: [
        ["Taxa de condomínio", "Tende a ter mais despesas a ratear", "Tende a ter menos despesas a ratear"],
        ["Espaço para receber pessoas", "Disponível no prédio, conforme as regras", "Depende de espaço externo"],
        ["Manutenção", "Mais itens para conservar", "Menos itens para conservar"],
        ["Convivência", "Exige regras de reserva e horário", "Menos pontos de atrito"],
        ["Ponto de atenção", "Conferir se o espaço será usado", "Conferir se a falta pesa na sua rotina"]
      ],
      destaque: null
    },
    faq: [
      { p: "Quem não usa a área de lazer paga por ela?",
        r: "Em geral, sim. As despesas das áreas comuns são rateadas conforme a convenção do condomínio. Confira o documento para saber como o rateio é feito." },
      { p: "Dá para saber quanto a área de lazer custa na taxa?",
        r: "A administração pode mostrar a previsão orçamentária e a prestação de contas, que detalham as despesas do condomínio." },
      { p: "Prédio sem área de lazer é pior?",
        r: "Não necessariamente. Depende da rotina de quem vai morar. Para quem usa pouco esses espaços, uma taxa com menos despesas pode fazer mais sentido." },
      { p: "O uso do salão de festas tem custo à parte?",
        r: "Isso depende do regimento de cada condomínio. Alguns cobram uma taxa de reserva e outros não. Vale conferir antes de comprar." },
      { p: "Posso falar com a Marins sobre um apartamento?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos e as plantas disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "manutencao-custo-elevador-sao-carlos",
    data: "23 de novembro de 2026",
    foto: "assets/img/blog/manutencao-elevador-predio-residencial.webp",
    fotoMini: "assets/img/blog/manutencao-elevador-predio-residencial-mini.webp",
    alt: "Hall de entrada do Edifício Trentino, da Marins Engenharia, com painel de madeira ripada, espelho, mesa lateral, duas poltronas e parede de vidro",
    titulo: "Manutenção e custo do elevador em prédio em São Carlos",
    resumo: "Como funciona a manutenção do elevador em prédio residencial, como o custo entra no condomínio e o que perguntar antes de comprar um apartamento.",
    seo: {
      kw: "manutenção e custo de elevador em São Carlos",
      meta: "Manutenção e custo de elevador em prédio residencial em São Carlos: como o contrato funciona, o que pesa no condomínio e o que perguntar antes de comprar.",
      categoria: "Morar em condomínio",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 23 de novembro de 2026"
    },
    resumoRapido: "O elevador é um equipamento que exige manutenção regular, feita por empresa contratada pelo condomínio. O custo entra na taxa mensal e é dividido entre os moradores. O que pesa é o tipo de contrato, a frequência das visitas e a reserva para trocas de peças maiores. Antes de comprar, pergunte quem faz a manutenção, como são tratados os chamados e se há reserva para reparos.",
    intro: "Em prédio com mais de alguns andares, o elevador é parte do dia a dia: carregar compras, subir com mala, chegar em casa com criança no colo. Por isso, o custo e o cuidado com esse equipamento merecem atenção de quem está comprando. Este texto explica, de forma geral, como a manutenção funciona, como o custo chega ao condomínio e o que vale perguntar durante a visita.",
    secoes: [
      {
        titulo: "Por que o elevador precisa de manutenção regular",
        paragrafos: [
          "Elevador tem partes mecânicas, elétricas e eletrônicas que se desgastam com o uso. Portas, cabos, freios, painel de comando e sensores precisam ser verificados e ajustados de tempos em tempos.",
          "A manutenção preventiva existe para reduzir paradas inesperadas e manter o equipamento seguro. Esperar o problema aparecer costuma sair mais caro e deixa os moradores sem o elevador por mais tempo."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Quem faz e como o serviço é contratado",
        paragrafos: [
          "Quem cuida do elevador é uma empresa especializada, contratada pelo condomínio. A escolha costuma passar pelo síndico e, conforme as regras do prédio, pode ser levada à assembleia.",
          "Os contratos variam. Em geral, vale entender quais serviços estão incluídos e quais são cobrados à parte."
        ],
        bullets: [
          "Visitas periódicas de verificação e ajuste.",
          "Atendimento de chamados quando o elevador para ou apresenta defeito.",
          "Lubrificação, limpeza técnica e regulagens de rotina.",
          "Troca de peças: se está no valor mensal ou é cobrada separadamente.",
          "Prazo de resposta da empresa para chamados urgentes."
        ],
        callout: { tipo: "info", texto: "Peça para ver o contrato de manutenção. Dois contratos com valores parecidos podem cobrir coisas bem diferentes." }
      },
      {
        titulo: "Como o custo chega à taxa de condomínio",
        paragrafos: [
          "O valor do contrato de manutenção entra nas despesas do condomínio e é rateado entre as unidades, junto com os demais gastos do prédio. Cada morador paga a sua parte na taxa mensal.",
          "O custo total depende de fatores como o número de elevadores, a idade do equipamento, o tipo de contrato e o uso. Não existe um valor único para todos os prédios, e por isso o número real deve ser confirmado com a administração."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Reserva para reparos maiores",
        paragrafos: [
          "Além da manutenção de rotina, equipamentos mais antigos podem precisar de trocas maiores, como modernização de painel ou substituição de componentes. Esses gastos não aparecem todo mês e, sem planejamento, podem virar uma cobrança extra.",
          "Um condomínio organizado costuma manter um fundo de reserva e discutir esses custos em assembleia. Pergunte se existe reserva e como ela é usada."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Uso e convivência",
        paragrafos: [
          "O desgaste do elevador também depende do uso. Mudanças e obras são situações em que o equipamento é muito exigido, e muitos condomínios definem horários, reservas e cuidados para esses casos.",
          "Essas regras costumam estar no regimento interno. Vale ler antes de comprar, principalmente se você pretende reformar ou se mudar com muitos móveis."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que perguntar antes de comprar",
        paragrafos: [
          "Na visita, observe o estado do elevador: se as portas fecham bem, se a parada nos andares é nivelada e se há informações de manutenção à vista. Depois, converse com a administração ou com moradores."
        ],
        bullets: [
          "Qual empresa faz a manutenção e com que frequência.",
          "Se o contrato inclui a troca de peças ou só as visitas.",
          "Quanto tempo a empresa leva para atender um chamado.",
          "Se existe fundo de reserva para reparos maiores.",
          "Se houve paradas longas do elevador no último ano.",
          "Quais regras valem para mudanças e entrega de materiais."
        ],
        callout: null
      }
    ],
    tabela: {
      titulo: "Manutenção preventiva e manutenção só quando quebra",
      colunas: ["Ponto", "Preventiva", "Só quando quebra"],
      linhas: [
        ["Paradas inesperadas", "Tendem a ser menos frequentes", "Mais frequentes"],
        ["Custo ao longo do tempo", "Mais previsível", "Varia conforme os defeitos"],
        ["Segurança", "Verificações programadas", "Depende do defeito aparecer"],
        ["Planejamento no condomínio", "Entra no orçamento mensal", "Pode gerar cobrança extra"],
        ["Ponto de atenção", "Conferir o que o contrato inclui", "Tempo parado até o reparo"]
      ],
      destaque: null
    },
    faq: [
      { p: "Quem paga a manutenção do elevador?",
        r: "O condomínio, com o valor dividido entre as unidades e cobrado na taxa mensal." },
      { p: "Quem mora no térreo também paga?",
        r: "Isso depende da convenção do condomínio. Em geral, o rateio segue o que está definido nela, então vale conferir o documento." },
      { p: "O contrato de manutenção cobre a troca de peças?",
        r: "Depende do contrato. Alguns incluem peças, outros cobram à parte. Leia o contrato ou peça à administração que explique." },
      { p: "O que fazer quando o elevador para?",
        r: "Avise a portaria ou a administração para que a empresa de manutenção seja acionada. Se houver pessoas presas, siga o procedimento do prédio e não tente abrir a porta por conta própria." },
      { p: "Posso falar com a Marins sobre um apartamento?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos e as plantas disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "gas-encanado-botijao-sao-carlos",
    data: "20 de novembro de 2026",
    foto: "assets/img/blog/gas-encanado-botijao-cozinha.webp",
    fotoMini: "assets/img/blog/gas-encanado-botijao-cozinha-mini.webp",
    alt: "Cozinha de apartamento do Edifício Turim, da Marins Engenharia, com bancada de granito, pia, fogão e janela ao fundo",
    titulo: "Gás encanado ou botijão em apartamento em São Carlos",
    resumo: "Como funcionam o gás encanado e o botijão em um prédio, o que muda na rotina e no custo, e o que conferir antes de comprar um apartamento.",
    seo: {
      kw: "gás encanado ou botijão em apartamento em São Carlos",
      meta: "Gás encanado ou botijão em apartamento em São Carlos: como cada sistema funciona, o que muda no dia a dia e o que conferir antes de comprar.",
      categoria: "Morar em condomínio",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 20 de novembro de 2026"
    },
    resumoRapido: "No gás encanado, o gás chega à cozinha por tubulação do prédio e é medido por consumo. No botijão, o morador compra, troca e armazena o recipiente. A escolha também depende do fogão ou cooktop que a cozinha usa. Antes de comprar, confira como a cozinha foi projetada, o que o prédio permite e como o gás é cobrado.",
    intro: "A cozinha de um apartamento é projetada para um tipo de equipamento, e o gás faz parte dessa decisão. Há prédios com gás encanado, prédios que usam botijão e cozinhas pensadas para cooktop elétrico. Este texto explica, de forma geral, como cada opção funciona e o que vale conferir na hora de escolher um apartamento.",
    secoes: [
      {
        titulo: "Como funciona o gás encanado",
        paragrafos: [
          "No gás encanado, uma tubulação leva o gás até a cozinha de cada apartamento. Não há recipiente para trocar: o gás está sempre disponível quando o registro está aberto.",
          "O consumo costuma ser medido por apartamento, e a cobrança segue o que o contrato com a fornecedora e as regras do condomínio definem. Pergunte como a leitura é feita e como o valor chega ao morador."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Como funciona o botijão",
        paragrafos: [
          "No botijão, o morador compra o recipiente, pede a troca quando acaba e escolhe onde e como guardá-lo, respeitando as regras do prédio.",
          "A vantagem é a independência: o gás é do apartamento, sem relação com o restante do prédio. O ponto de atenção é a rotina de reposição e o espaço que o recipiente ocupa."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Instalação, manutenção e troca de mangueiras e reguladores devem ser feitas por profissional habilitado." }
      },
      {
        titulo: "O que muda na rotina",
        paragrafos: [
          "A diferença aparece em pequenas tarefas do dia a dia. Veja o que costuma pesar em cada caso."
        ],
        bullets: [
          "Gás encanado: não há troca nem risco de o gás acabar no meio do preparo.",
          "Botijão: é preciso acompanhar o nível e pedir a reposição com antecedência.",
          "Gás encanado: a cobrança acompanha o consumo medido.",
          "Botijão: o custo vem de cada compra, no momento da troca."
        ],
        callout: null
      },
      {
        titulo: "E o cooktop elétrico?",
        paragrafos: [
          "Há cozinhas que dispensam o gás. Nesse caso, o equipamento funciona com energia elétrica e o custo aparece na conta de luz, sem tubulação nem botijão.",
          "Se a cozinha foi projetada para cooktop elétrico, trocar por fogão a gás pode exigir adaptações e a autorização do condomínio. Confirme antes de planejar a mudança."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que conferir antes de comprar",
        paragrafos: [
          "Peça à construtora ou à administração informações claras sobre o gás do prédio e leve a pergunta para a visita."
        ],
        bullets: [
          "O prédio tem gás encanado, usa botijão ou prevê cooktop elétrico?",
          "Onde ficam os pontos de gás ou de tomada de alta potência na cozinha?",
          "Se houver tubulação, como o consumo é medido e cobrado?",
          "Se for botijão, onde ele pode ser guardado segundo o regimento?",
          "Quem faz a manutenção da parte comum da instalação?"
        ],
        callout: null
      },
      {
        titulo: "O que os prédios da Marins informam",
        paragrafos: [
          "Nos dados da Marins Engenharia, a cozinha do Edifício Turim, na Rua São Joaquim, 1885, é descrita com gás encanado.",
          "Os edifícios Trivoli, Trento e Ferretto são descritos com cozinha com cooktop elétrico. A Marins não informa aqui as regras de cobrança de cada prédio. Para esse detalhe, consulte o time de vendas ou o condomínio."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Gás encanado, botijão e cooktop elétrico lado a lado",
      colunas: ["Ponto", "Gás encanado", "Botijão", "Cooktop elétrico"],
      linhas: [
        ["Origem da energia", "Tubulação do prédio", "Recipiente comprado pelo morador", "Rede elétrica"],
        ["Reposição", "Não há", "Troca periódica", "Não há"],
        ["Como o custo aparece", "Consumo medido e cobrado", "Compra a cada troca", "Conta de luz"],
        ["Espaço necessário", "Apenas o ponto na cozinha", "Local para guardar o recipiente", "Apenas o ponto elétrico"],
        ["O que confirmar", "Regras de medição e cobrança", "Regras do regimento sobre armazenamento", "Capacidade da instalação elétrica"]
      ],
      destaque: null
    },
    faq: [
      { p: "Gás encanado é melhor que botijão?",
        r: "Depende do prédio e da rotina. O gás encanado dispensa a troca, e o botijão dá independência ao apartamento. Compare a praticidade e a forma de cobrança." },
      { p: "Posso trocar o cooktop elétrico por um fogão a gás?",
        r: "Pode exigir adaptações na instalação e autorização do condomínio. Consulte a convenção, o regimento interno e um profissional habilitado." },
      { p: "Quem cuida da tubulação de gás do prédio?",
        r: "A parte comum costuma ser responsabilidade do condomínio, e a parte interna do apartamento, do morador. Confirme essa divisão no regimento." },
      { p: "Como saber qual sistema o apartamento usa?",
        r: "Pergunte à construtora ou à administração e observe os pontos de gás ou de tomada na cozinha durante a visita." },
      { p: "Posso falar com a Marins sobre um apartamento?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos e as plantas disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "energia-solar-predio-residencial-sao-carlos",
    data: "18 de novembro de 2026",
    foto: "assets/img/blog/energia-solar-predio-residencial.webp",
    fotoMini: "assets/img/blog/energia-solar-predio-residencial-mini.webp",
    alt: "Fachada do Edifício Ana Terra, da Marins Engenharia, vista da rua em um dia de céu azul, com varandas e paredes claras",
    titulo: "Energia solar em prédio residencial: como funciona",
    resumo: "Como a energia solar pode servir um prédio de apartamentos, o que muda para o condomínio e para o morador, e o que perguntar antes de comprar.",
    seo: {
      kw: "energia solar em prédio residencial em São Carlos",
      meta: "Energia solar em prédio residencial em São Carlos: como o sistema funciona no condomínio, quem decide e paga, e o que perguntar antes de comprar.",
      categoria: "Morar em condomínio",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 18 de novembro de 2026"
    },
    resumoRapido: "Em prédio, a energia solar costuma ser instalada no telhado ou na cobertura e atender as áreas comuns do condomínio. Atender também os apartamentos depende de arranjo específico com a distribuidora e de decisão dos moradores. Antes de comprar, pergunte se o prédio tem sistema, o que ele alimenta e quem cuida da manutenção.",
    intro: "A energia solar aparece cada vez mais nas conversas sobre custo de morar. Em casa, o raciocínio é simples: o telhado é seu. Em prédio, o telhado é de todos, e a decisão passa pelo condomínio. Este texto explica, de forma geral, como a energia solar funciona em um edifício residencial e o que vale conferir na hora de escolher um apartamento.",
    secoes: [
      {
        titulo: "Como o sistema funciona",
        paragrafos: [
          "Um sistema solar é formado por placas, que captam a luz do sol, e por um inversor, que transforma essa energia na forma usada pelas instalações do prédio. Em geral, o sistema fica ligado à rede da distribuidora de energia.",
          "Quando as placas produzem mais do que o prédio consome naquele momento, o excedente pode ser injetado na rede e virar crédito para uso posterior. As condições desse crédito são definidas pela regulação e pela distribuidora, e podem mudar com o tempo."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Onde as placas ficam em um prédio",
        paragrafos: [
          "O lugar mais comum é a cobertura ou o telhado sobre a caixa de escada e o reservatório. Esse espaço é área comum, então a instalação precisa de aprovação do condomínio.",
          "Também é preciso verificar se a laje e a estrutura comportam o peso, se há sombra de construções vizinhas e como será o acesso para limpeza e manutenção."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "A análise técnica do telhado e da estrutura deve ser feita por profissional habilitado, antes da contratação." }
      },
      {
        titulo: "O que a energia solar costuma atender",
        paragrafos: [
          "Quando o sistema é do condomínio, o caso mais comum é abater o consumo das áreas comuns. Isso reduz uma das despesas que entram na taxa mensal."
        ],
        bullets: [
          "Iluminação do hall, da escada e da garagem.",
          "Elevador e portão automático.",
          "Bombas de água e equipamentos de segurança.",
          "Áreas de lazer, quando existem."
        ],
        callout: null
      },
      {
        titulo: "E a conta de luz de cada apartamento?",
        paragrafos: [
          "Cada apartamento tem o seu medidor e a sua conta. Levar a geração solar para essas contas exige um arranjo próprio, com regras definidas pela distribuidora e acordo entre os interessados.",
          "Por isso, não presuma que o prédio com placas reduz a conta individual. Pergunte, de forma específica, o que o sistema alimenta."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Quem decide, quem paga e quem cuida",
        paragrafos: [
          "A instalação em área comum costuma ser levada à assembleia, e o investimento pode sair do fundo de reserva, de rateio extra ou de contrato com empresa especializada. Cada forma tem implicações diferentes para o morador.",
          "Depois da instalação, o sistema pede limpeza periódica e acompanhamento da produção. Confirme quem faz isso e como o custo aparece na prestação de contas."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que perguntar antes de comprar",
        paragrafos: [
          "Se o prédio já tem placas, peça os documentos do sistema e a ata que aprovou a instalação. Se não tem, pergunte se o assunto já foi discutido em assembleia."
        ],
        bullets: [
          "O prédio tem sistema solar instalado ou previsto?",
          "O que ele alimenta: só áreas comuns ou também unidades?",
          "Quem é o responsável pela manutenção e qual é o custo?",
          "O telhado tem espaço livre e estrutura para novas placas?",
          "Como o ganho aparece na prestação de contas do condomínio?"
        ],
        callout: null
      }
    ],
    tabela: {
      titulo: "Energia solar no prédio: o que decidir",
      colunas: ["Ponto", "O que conferir", "Quem costuma decidir"],
      linhas: [
        ["Local das placas", "Espaço, sombra e resistência da laje", "Condomínio, com apoio técnico"],
        ["O que o sistema atende", "Áreas comuns ou também unidades", "Assembleia e distribuidora"],
        ["Investimento", "Fundo de reserva, rateio ou contrato", "Assembleia"],
        ["Manutenção", "Limpeza e acompanhamento da produção", "Síndico e administração"],
        ["Crédito de energia", "Regras vigentes da distribuidora", "Regulação e distribuidora"]
      ],
      destaque: null
    },
    faq: [
      { p: "Todo prédio pode ter energia solar?",
        r: "Depende do espaço no telhado, da estrutura, da incidência de sol e da aprovação do condomínio. A avaliação deve ser feita por profissional habilitado." },
      { p: "A energia solar reduz a taxa de condomínio?",
        r: "Pode reduzir a despesa com energia das áreas comuns. O efeito depende do tamanho do sistema, do consumo do prédio e do custo de instalação e manutenção." },
      { p: "O morador pode instalar placas por conta própria?",
        r: "Em geral, as placas ficam em área comum, então é preciso autorização do condomínio. Consulte a convenção e o regimento interno." },
      { p: "As regras de crédito de energia mudam?",
        r: "Podem mudar. Confirme as condições vigentes com a distribuidora de energia antes de decidir." },
      { p: "Posso falar com a Marins sobre um apartamento?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos e as plantas disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "mobiliar-apartamento-locacao-sao-carlos",
    data: "16 de novembro de 2026",
    foto: "assets/img/blog/mobiliar-apartamento-locacao.webp",
    fotoMini: "assets/img/blog/mobiliar-apartamento-locacao-mini.webp",
    alt: "Bancada de cozinha equipada, com purificador de água, utensílios pendurados, escorredor de pratos e cooktop elétrico, em foto da galeria do Edifício Trento, da Marins Engenharia",
    titulo: "Mobiliar um apartamento para locação em São Carlos",
    resumo: "O que mobiliar primeiro, o que deixar de fora e como pensar a escolha de móveis conforme o apartamento seja para aluguel por temporada ou por contrato tradicional.",
    seo: {
      kw: "mobiliar apartamento para locação em São Carlos",
      meta: "Mobiliar apartamento para locação em São Carlos: o que priorizar, o que evitar e como a escolha muda entre aluguel por temporada e contrato tradicional.",
      categoria: "Investimento",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 16 de novembro de 2026"
    },
    resumoRapido: "Mobiliar um apartamento para locação começa por uma pergunta: quem vai morar nele. Na hospedagem por temporada, o hóspede espera chegar e usar, então cama, cozinha equipada e enxoval fazem parte do pacote. No aluguel tradicional, o inquilino costuma levar os próprios móveis, e o apartamento vazio ou com poucos itens fixos tende a bastar. Em ambos os casos, vale escolher peças simples, resistentes e fáceis de limpar, e conferir antes o que a convenção e o contrato permitem.",
    intro: "Quem compra um apartamento para alugar logo se pergunta se deve entregá-lo mobiliado. A resposta depende do tipo de locação e do perfil de quem vai morar. Este texto explica, em linhas gerais, como pensar essa escolha em São Carlos, sem prometer retorno nem fixar valores.",
    secoes: [
      {
        titulo: "Comece pelo tipo de locação",
        paragrafos: [
          "Na locação por temporada, o hóspede fica poucos dias e viaja com pouca bagagem. Ele precisa encontrar o apartamento pronto: cama, roupa de cama e banho, utensílios de cozinha e o básico para trabalhar ou descansar.",
          "No aluguel tradicional, o inquilino costuma ficar meses ou anos e prefere montar o espaço do seu jeito. Nesse caso, entregar o imóvel sem móveis, ou apenas com os itens fixos, como armários de cozinha, é o caminho mais comum."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que priorizar quando o apartamento é mobiliado",
        paragrafos: [
          "Em um apartamento compacto, cada peça precisa ter função clara. Comece pelo que o morador usa todos os dias e deixe a decoração para o fim.",
          "A cozinha pesa muito na percepção de quem se hospeda. Bancada livre, panelas, pratos, talheres e um bom conjunto de utensílios mostram cuidado e evitam que o hóspede precise comprar o básico."
        ],
        bullets: [
          "Cama confortável, com colchão de boa qualidade e roupa de cama de reposição.",
          "Cozinha com utensílios completos para o número de hóspedes que o imóvel comporta.",
          "Mesa ou bancada que sirva para refeição e para trabalhar.",
          "Sofá ou sofá-cama, quando a sala permitir.",
          "Cortinas ou persianas que escureçam o quarto.",
          "Armário ou espaço para guardar a bagagem."
        ],
        callout: null
      },
      {
        titulo: "Peças simples, resistentes e fáceis de limpar",
        paragrafos: [
          "Quem aluga paga o desgaste. Móveis com tecido claro, laca delicada ou acabamento difícil de limpar envelhecem rápido quando passam por muitas mãos. Prefira superfícies laváveis, estofados resistentes e peças fáceis de repor.",
          "Evite itens raros ou de difícil reposição. Se um copo ou uma cadeira quebrar, o ideal é conseguir comprar outro igual sem esforço."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que o espaço e a planta pedem",
        paragrafos: [
          "A metragem define o que cabe. Em um apartamento de um dormitório, uma cama grande, um sofá e uma mesa já ocupam boa parte da área. Meça os cômodos antes de comprar e confirme que as portas, o elevador e a escada comportam as peças.",
          "Leia a planta com atenção aos pontos de tomada, à posição das janelas e à circulação. Um móvel que bloqueia a abertura de uma porta ou de uma janela atrapalha o uso e pode virar motivo de reclamação."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Contrato, inventário e condomínio",
        paragrafos: [
          "Quando o apartamento é alugado mobiliado, vale fazer uma lista com os itens e o estado de cada um, de preferência com fotos, e anexá-la ao contrato. Assim, na devolução, não há dúvida sobre o que foi entregue.",
          "Confira também a convenção e o regimento interno do condomínio. Eles podem tratar de horário de mudança, uso do elevador de serviço e entrada de móveis, e alguns prédios têm regras específicas para hospedagem de curta duração."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Guarde as notas dos móveis e eletrodomésticos e o inventário assinado. Os dois documentos ajudam em qualquer discussão sobre danos ou reposição." }
      },
      {
        titulo: "O que a Marins informa sobre hospedagem",
        paragrafos: [
          "O site da Marins Engenharia mantém uma página de apartamentos para hospedagem pelo AirBnB, em unidades dos edifícios Ferretto, Trieste e Trento, em São Carlos. Cada anúncio mostra o número de hóspedes, as camas e a descrição da unidade.",
          "Quem pensa em mobiliar um imóvel para esse fim pode consultar essa página e ver como as unidades são apresentadas. Para a compra de um apartamento, o time de vendas esclarece as dúvidas sobre cada prédio."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Mobiliado ou vazio: o que muda em cada modelo",
      colunas: ["Item", "Locação por temporada", "Aluguel tradicional"],
      linhas: [
        ["Móveis", "Cama, sofá, mesa e armário já no imóvel", "Em geral o inquilino leva os próprios"],
        ["Cozinha", "Utensílios e eletrodomésticos básicos incluídos", "Armários e, às vezes, cooktop ou fogão"],
        ["Enxoval", "Roupa de cama e banho fornecida", "Responsabilidade do inquilino"],
        ["Reposição", "Frequente, por causa do uso intenso", "Menor, concentrada nos itens fixos"],
        ["Inventário", "Útil para controlar o estado das peças", "Necessário se houver móveis incluídos"]
      ],
      destaque: null
    },
    faq: [
      { p: "Preciso mobiliar para alugar?",
        r: "Depende do modelo. Na locação por temporada, o imóvel mobiliado é a regra. No aluguel tradicional, muitos inquilinos preferem levar os próprios móveis." },
      { p: "Vale a pena comprar tudo de uma vez?",
        r: "Muitos proprietários começam pelo essencial e completam depois, conforme as avaliações e as necessidades que aparecem. Priorize cama, cozinha e o que o hóspede usa todo dia." },
      { p: "Quem paga se um móvel estragar?",
        r: "O contrato deve dizer. Por isso, vale anexar um inventário com o estado dos itens e deixar claro quem responde por danos além do desgaste normal." },
      { p: "O condomínio pode limitar a entrada de móveis?",
        r: "Pode haver regras de horário e de uso do elevador. Consulte a convenção e o regimento interno do prédio antes de combinar a entrega." },
      { p: "Posso tirar dúvidas sobre um apartamento da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça os apartamentos para hospedagem",
      texto: "Veja no site os apartamentos da Marins Engenharia disponíveis para hospedagem em São Carlos ou fale com o time de vendas."
    },
    fontes: []
  },
  {
    id: "hospedagem-aplicativo-condominio-sao-carlos",
    data: "13 de novembro de 2026",
    foto: "assets/img/blog/hospedagem-aplicativo-condominio.jpg",
    fotoMini: "assets/img/blog/hospedagem-aplicativo-condominio.jpg",
    alt: "Entrada do Edifício Turim, da Marins Engenharia, com letreiro, caixas de correio e leitor de acesso ao lado da porta",
    titulo: "Hospedagem por aplicativo em condomínio: as regras",
    resumo: "O que conferir na convenção e no regimento interno antes de hospedar por aplicativo em um apartamento, e como evitar conflito com o condomínio e os vizinhos.",
    seo: {
      kw: "hospedagem por aplicativo em condomínio em São Carlos",
      meta: "Hospedagem por aplicativo em condomínio em São Carlos: o que a convenção e o regimento podem dizer, o que conferir antes e como lidar com os vizinhos.",
      categoria: "Investimento",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 13 de novembro de 2026"
    },
    resumoRapido: "Quem quer hospedar por aplicativo em um apartamento deve ler antes a convenção e o regimento interno do condomínio. São esses documentos, e as decisões de assembleia, que dizem se a hospedagem de curta duração é permitida, com quais condições e quais multas. O ideal é confirmar por escrito com a administração, antes de anunciar, e combinar com o hóspede as regras de uso das áreas comuns.",
    intro: "Anunciar um apartamento por aplicativo parece simples: fotos, preço e calendário. Mas o imóvel fica dentro de um condomínio, com moradores e regras próprias. Este texto explica, em linhas gerais, onde estão essas regras e o que vale conferir antes de receber o primeiro hóspede em São Carlos.",
    secoes: [
      {
        titulo: "Onde estão as regras do condomínio",
        paragrafos: [
          "A convenção do condomínio é o documento principal. Ela define a finalidade das unidades, os direitos e os deveres dos condôminos e como as decisões são tomadas. O regimento interno detalha o dia a dia: horários, uso das áreas comuns, mudanças e entrada de visitantes.",
          "Além desses dois documentos, vale ler as atas das últimas assembleias. Uma regra sobre hospedagem pode ter sido aprovada depois da convenção original e estar registrada só na ata."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que esses documentos podem dizer sobre hospedagem",
        paragrafos: [
          "Cada condomínio decide à sua maneira. Alguns permitem a hospedagem de curta duração sem restrições além das regras comuns. Outros exigem cadastro dos hóspedes, limitam o número de pessoas por unidade ou proíbem o formato. Por isso, não existe resposta única que valha para todos os prédios.",
          "Quando o texto é omisso ou ambíguo, a dúvida costuma ser resolvida em assembleia ou, em último caso, na Justiça. Quem investe na compra de um apartamento pensando em hospedagem deve resolver essa dúvida antes de comprar, e não depois."
        ],
        bullets: [
          "Hospedagem de curta duração permitida, proibida ou condicionada.",
          "Exigência de cadastro e de identificação dos hóspedes na portaria.",
          "Limite de pessoas por apartamento.",
          "Regras para uso de piscina, salão e outras áreas comuns, quando houver.",
          "Penalidades previstas para infrações."
        ],
        callout: { tipo: "alerta", texto: "Peça à administração a resposta por escrito e guarde uma cópia da convenção, do regimento e da última ata. Isso evita desencontro de informação depois." }
      },
      {
        titulo: "Cadastro, portaria e controle de acesso",
        paragrafos: [
          "Quem recebe hóspedes precisa avisar a portaria sobre quem entra, quando e por quanto tempo. Em prédios com portaria remota ou sem porteiro, o controle costuma ser feito por senha, cadastro de visitantes ou aplicativo do condomínio. Entender como funciona o acesso no seu prédio evita que o hóspede chegue e não consiga entrar.",
          "Defina com antecedência como o hóspede recebe a chave ou a senha e quem atende se houver problema fora do horário comercial."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Convivência com os vizinhos",
        paragrafos: [
          "A maior parte dos conflitos nasce do barulho, da circulação de pessoas desconhecidas e do uso inadequado das áreas comuns. São problemas de convivência, e uma boa orientação ao hóspede resolve boa parte deles.",
          "Envie as regras principais antes da chegada: horário de silêncio, destino do lixo, uso do elevador e das vagas. Se algum vizinho reclamar, responda rápido e procure resolver direto, antes que a queixa chegue à assembleia."
        ],
        bullets: [
          "Informe o horário de silêncio do prédio ao hóspede.",
          "Explique onde estacionar e onde descartar o lixo.",
          "Deixe um contato para o síndico ou a administração falarem com você.",
          "Responda às reclamações com rapidez."
        ],
        callout: null
      },
      {
        titulo: "Responsabilidade do proprietário",
        paragrafos: [
          "Perante o condomínio, quem responde por multas e danos é o proprietário da unidade, mesmo que o problema tenha sido causado por um hóspede. Por isso, combine com quem hospeda como serão tratados danos e quebras, e mantenha o registro dos hóspedes de cada estadia.",
          "Se o imóvel estiver alugado por contrato tradicional, o contrato deve dizer se o inquilino pode ou não hospedar por aplicativo. Sem essa previsão, o risco de desentendimento é maior."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Quando a hospedagem é parte do projeto",
        paragrafos: [
          "O site da Marins Engenharia mantém uma página de apartamentos para hospedagem pelo AirBnB, em unidades dos edifícios Ferretto, Trieste e Trento, em São Carlos. Cada prédio tem suas próprias regras de condomínio, e quem pensa em comprar um apartamento para esse fim deve consultar a convenção e o regimento do edifício específico.",
          "Esse é o ponto central do texto: o que vale em um prédio pode não valer em outro. A leitura dos documentos do condomínio vem antes de qualquer plano de hospedagem."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "O que conferir antes de hospedar por aplicativo",
      colunas: ["Item", "Onde verificar", "Por que importa"],
      linhas: [
        ["Hospedagem de curta duração", "Convenção e atas de assembleia", "Define se o formato é permitido, proibido ou condicionado"],
        ["Cadastro de hóspedes", "Regimento interno e portaria", "Evita problemas de acesso e de segurança"],
        ["Uso das áreas comuns", "Regimento interno", "Orienta o hóspede e reduz reclamações"],
        ["Multas e penalidades", "Convenção e regimento", "Mostra o risco de infração para o proprietário"],
        ["Aluguel com inquilino", "Contrato de locação", "Deixa claro se o inquilino pode hospedar"]
      ],
      destaque: null
    },
    faq: [
      { p: "Posso hospedar por aplicativo em qualquer condomínio?",
        r: "Não necessariamente. A permissão depende da convenção, do regimento interno e das decisões de assembleia de cada prédio. Confira esses documentos antes de anunciar." },
      { p: "Quem responde se o hóspede causar um problema?",
        r: "Perante o condomínio, em geral o proprietário da unidade. Por isso vale combinar com o hóspede as regras de uso e manter o registro de cada estadia." },
      { p: "O condomínio pode proibir a hospedagem depois de eu comprar?",
        r: "Os condomínios podem mudar regras por decisão de assembleia, conforme o quórum que a convenção e a legislação exigirem. Por isso, acompanhe as atas e consulte a administração." },
      { p: "Como comunico a portaria sobre os hóspedes?",
        r: "Pergunte à administração qual o procedimento do prédio. Pode ser lista de visitantes, senha, cadastro prévio ou aplicativo do condomínio." },
      { p: "Posso tirar dúvidas sobre um apartamento da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça os apartamentos para hospedagem",
      texto: "Veja no site os apartamentos da Marins Engenharia disponíveis para hospedagem em São Carlos ou fale com o time de vendas."
    },
    fontes: []
  },
  {
    id: "locacao-temporada-aluguel-tradicional-sao-carlos",
    data: "11 de novembro de 2026",
    foto: "assets/img/blog/locacao-temporada-aluguel-tradicional.webp",
    fotoMini: "assets/img/blog/locacao-temporada-aluguel-tradicional-mini.webp",
    alt: "Vista de telhados e prédios de São Carlos, em foto da galeria do Edifício Trento, da Marins Engenharia",
    titulo: "Aluguel por temporada ou tradicional em São Carlos",
    resumo: "As diferenças entre alugar por temporada e por contrato tradicional: rotina de trabalho, custos, vacância e o perfil de imóvel que combina com cada modelo.",
    seo: {
      kw: "locação por temporada e aluguel tradicional em São Carlos",
      meta: "Locação por temporada e aluguel tradicional em São Carlos: como cada modelo funciona e o que muda em custos, rotina e vacância para o dono do imóvel.",
      categoria: "Investimento",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 11 de novembro de 2026"
    },
    resumoRapido: "No aluguel tradicional, o contrato é longo e a rotina do proprietário é leve. Na locação por temporada, as estadias são curtas e exigem anúncio, limpeza, enxoval e atendimento constantes. Nenhum modelo é melhor em si: a escolha depende do tempo que o dono tem, do imóvel e da procura da região. Vale comparar custos e esforço, e não apenas a diária ou o valor mensal.",
    intro: "Quem tem um apartamento para alugar em São Carlos costuma chegar à mesma dúvida: contrato de longa duração ou hospedagem por temporada. Os dois modelos funcionam, mas pedem rotinas e custos diferentes. Este texto explica as diferenças em linhas gerais, sem prometer retorno, para ajudar na comparação.",
    secoes: [
      {
        titulo: "Como cada modelo funciona",
        paragrafos: [
          "No aluguel tradicional, o proprietário e o inquilino assinam um contrato de duração mais longa. O inquilino mora no imóvel, paga um valor mensal e cuida do uso do dia a dia. O dono recebe, acompanha o contrato e responde pelas questões estruturais do apartamento.",
          "Na locação por temporada, o imóvel recebe hóspedes por períodos curtos, de poucos dias ou semanas, geralmente por meio de plataformas de reserva. Cada estadia tem entrada, saída, limpeza e troca de enxoval."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que muda na rotina de quem aluga",
        paragrafos: [
          "O aluguel tradicional pede pouco da rotina depois que o inquilino se instala. Os contatos se concentram no início do contrato, na vistoria de entrada e saída e nos reparos eventuais.",
          "A temporada exige presença quase diária. Alguém precisa responder aos interessados, receber os hóspedes, cuidar da limpeza entre uma estadia e outra e resolver imprevistos. Muitos donos contratam uma pessoa ou uma empresa para isso, o que entra na conta."
        ],
        bullets: [
          "Tradicional: poucos contatos, contrato longo, rotina previsível.",
          "Temporada: contato frequente, estadias curtas, rotina de operação.",
          "Nos dois casos, o apartamento precisa estar em bom estado de conservação."
        ],
        callout: null
      },
      {
        titulo: "Os custos que entram na conta",
        paragrafos: [
          "A diária costuma ser mais alta do que o valor mensal proporcional de um contrato longo, mas isso não quer dizer lucro maior. Na temporada, entram custos que o aluguel tradicional quase não tem.",
          "No modelo tradicional, os gastos principais são condomínio e impostos do imóvel, em geral conforme o contrato, além de reparos e eventual taxa de administradora. Quem calcula só a receita bruta tende a se enganar nos dois casos."
        ],
        bullets: [
          "Enxoval, utensílios e reposição de itens da casa.",
          "Limpeza a cada saída de hóspede.",
          "Taxa das plataformas de reserva e eventual gestão do anúncio.",
          "Contas de água, luz e internet, que na temporada ficam com o dono.",
          "Períodos sem hóspedes, chamados de vacância."
        ],
        callout: { tipo: "alerta", texto: "Compare os dois modelos pelo resultado líquido do ano e pelo esforço que cada um exige, e não pelo valor da diária ou do mensal isolado." }
      },
      {
        titulo: "Vacância e regularidade da renda",
        paragrafos: [
          "O aluguel tradicional dá renda mais regular enquanto o contrato dura, mas há o risco de ficar sem inquilino entre um contrato e outro, e de inadimplência. A temporada oscila mais ao longo do ano e depende de eventos, calendário universitário e da avaliação do anúncio.",
          "Em uma cidade com universidades e polo de tecnologia, como São Carlos, a procura por moradia e por hospedagem tem motivos diferentes. Vale observar a demanda real da região do imóvel antes de escolher o modelo."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O condomínio e as regras do prédio",
        paragrafos: [
          "Antes de optar pela temporada, confira o que a convenção e o regimento interno do condomínio dizem sobre hospedagem de curta duração. Alguns prédios têm regras específicas, como cadastro de hóspedes, horários e limite de pessoas.",
          "No aluguel tradicional, o inquilino também deve seguir o regimento, e o proprietário continua responsável perante o condomínio. Por isso, o contrato deve deixar claro quem paga cada despesa."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Um exemplo no portfólio da Marins",
        paragrafos: [
          "O site da Marins Engenharia tem uma página de apartamentos para hospedagem pelo AirBnB, em unidades dos edifícios Ferretto, Trieste e Trento. São apartamentos de um e de dois dormitórios, com sacada envidraçada em parte deles, que mostram como o formato de temporada aparece na prática.",
          "Isso não significa que esse seja o melhor modelo para outro imóvel. O formato compacto, com suíte, atende ao hóspede em estadia curta, mas o mesmo apartamento pode ser alugado com contrato tradicional."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Aluguel tradicional e locação por temporada lado a lado",
      colunas: ["Aspecto", "Aluguel tradicional", "Locação por temporada"],
      linhas: [
        ["Duração", "Contrato de longo prazo", "Estadias curtas, por diária ou semana"],
        ["Rotina do proprietário", "Leve, com contatos pontuais", "Frequente, com limpeza e atendimento"],
        ["Custos adicionais", "Condomínio, reparos e administradora, conforme o contrato", "Enxoval, limpeza, taxas de plataforma e contas da casa"],
        ["Regularidade da renda", "Mais previsível enquanto o contrato durar", "Oscila conforme a procura e o calendário"],
        ["Regras do condomínio", "Regimento interno e contrato", "Convenção e regras sobre hospedagem de curta duração"]
      ],
      destaque: null
    },
    faq: [
      { p: "Qual modelo rende mais, temporada ou aluguel tradicional?",
        r: "Depende do imóvel, da localização e da gestão. A diária costuma ser maior, mas os custos e a vacância também. Compare o resultado líquido de um ano, e não apenas o valor bruto." },
      { p: "Posso alugar por temporada em qualquer condomínio?",
        r: "Não necessariamente. Confira a convenção e o regimento interno do prédio, que podem restringir ou regular a hospedagem de curta duração." },
      { p: "Preciso de alguém para cuidar do imóvel na temporada?",
        r: "Na prática, sim. Limpeza, troca de enxoval e atendimento acontecem a cada estadia. O dono pode fazer sozinho ou contratar uma pessoa ou empresa." },
      { p: "O mesmo apartamento pode mudar de modelo depois?",
        r: "Pode, desde que o contrato em vigor e as regras do condomínio permitam. Planeje os prazos para não deixar o imóvel parado entre um modelo e outro." },
      { p: "Posso tirar dúvidas sobre um apartamento da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça os apartamentos para hospedagem",
      texto: "Veja no site os apartamentos da Marins Engenharia disponíveis para hospedagem em São Carlos ou fale com o time de vendas."
    },
    fontes: []
  },
  {
    id: "garantia-construtora-apos-entrega-sao-carlos",
    data: "9 de novembro de 2026",
    foto: "assets/img/blog/garantia-construtora-pos-entrega.webp",
    fotoMini: "assets/img/blog/garantia-construtora-pos-entrega-mini.webp",
    alt: "Detalhe da fachada do Edifício Ana Terra, da Marins Engenharia, na Rua Dona Maria Jacinta, com sacadas, janelas venezianas e céu azul",
    titulo: "Garantia da construtora após a entrega em São Carlos",
    resumo: "Como funciona a garantia depois que o apartamento é entregue: o que a construtora responde, o que é manutenção do morador e como pedir assistência.",
    seo: {
      kw: "garantia da construtora após a entrega em São Carlos",
      meta: "Garantia da construtora após a entrega em São Carlos: o que cobre, o que é manutenção do morador, o papel do manual do proprietário e como pedir reparo.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 9 de novembro de 2026"
    },
    resumoRapido: "A garantia pós-entrega cobre defeitos de construção, e não o desgaste normal do uso. Os prazos variam conforme o sistema do prédio e devem estar no manual do proprietário. Para manter o direito, o morador precisa fazer a manutenção indicada, guardar os documentos e registrar cada problema por escrito.",
    intro: "Receber as chaves não encerra a relação com a construtora. Se algo apresentar defeito depois da mudança, o comprador tem direito a assistência dentro de certas condições. Este texto explica, em linhas gerais, como funciona a garantia, o que costuma ficar de fora e como se organizar para pedir um reparo.",
    secoes: [
      {
        titulo: "O que a garantia cobre",
        paragrafos: [
          "A garantia trata de defeitos de construção: falhas de projeto, de material ou de execução que aparecem depois da entrega. Um vazamento por instalação mal feita ou uma infiltração por falha de impermeabilização são exemplos.",
          "Cada sistema do prédio tem um prazo próprio. Estrutura, instalações, esquadrias e acabamentos não seguem o mesmo calendário. Por isso, o prazo de cada item deve estar escrito, e não apenas combinado de palavra."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que fica de fora",
        paragrafos: [
          "Desgaste natural, mau uso e falta de manutenção não entram na garantia. Uma pintura que escurece com o tempo ou um rejunte que se solta por limpeza inadequada são casos comuns.",
          "Alterações feitas pelo morador também podem comprometer a garantia do sistema afetado. Antes de mexer em paredes, instalações ou esquadrias, confira o manual e as regras do condomínio."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Reformas que alteram instalações ou paredes podem afetar a garantia do sistema envolvido. Consulte o manual do proprietário antes de começar." }
      },
      {
        titulo: "O manual do proprietário é o ponto de partida",
        paragrafos: [
          "O manual reúne as orientações de uso e de manutenção do apartamento e das áreas comuns. Ele indica quais itens exigem cuidado periódico e a quem recorrer em caso de defeito.",
          "Peça o manual na entrega, junto com o termo de recebimento. Se ele não vier, solicite por escrito."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Como pedir assistência",
        paragrafos: [
          "Quando notar um problema, registre-o assim que possível. Quanto mais claro o registro, mais simples é a análise."
        ],
        bullets: [
          "Descreva o problema com data, local e, se possível, fotos ou vídeo.",
          "Envie o pedido por um canal que deixe registro, como e-mail ou protocolo.",
          "Guarde o número do protocolo e as respostas recebidas.",
          "Combine por escrito a data da visita técnica e do reparo.",
          "Não faça o conserto por conta própria antes da análise, para não perder o direito."
        ],
        callout: null
      },
      {
        titulo: "Documentos que valem guardar",
        paragrafos: [
          "Mantenha em uma pasta o contrato, o memorial descritivo, o termo de recebimento, a lista de pendências da vistoria, o manual do proprietário e os registros de manutenção. Esses papéis mostram o que foi entregue, o que foi combinado e como o apartamento foi cuidado."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Áreas comuns e o papel do condomínio",
        paragrafos: [
          "Nas áreas comuns, quem pede a assistência costuma ser o condomínio, por meio do síndico. Defeitos em fachada, garagem ou elevador devem ser levados a ele, para que o pedido seja feito de forma conjunta e documentada."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Garantia e manutenção: quem responde",
      colunas: ["Situação", "Em geral", "O que fazer"],
      linhas: [
        ["Defeito de construção", "Construtora, dentro do prazo do sistema", "Registrar por escrito e pedir a visita técnica"],
        ["Desgaste natural pelo uso", "Morador", "Seguir a manutenção indicada no manual"],
        ["Dano por mau uso ou reforma", "Morador", "Consultar o manual antes de alterar"],
        ["Defeito em área comum", "Condomínio pede a assistência", "Levar o caso ao síndico"],
        ["Pendência da vistoria de entrega", "Construtora, conforme o termo", "Cobrar o reparo no prazo combinado"]
      ],
      destaque: null
    },
    faq: [
      { p: "A garantia vale para qualquer problema no apartamento?",
        r: "Não. Ela cobre defeitos de construção. Desgaste normal, mau uso e falta de manutenção ficam por conta do morador." },
      { p: "Onde encontro os prazos de cada item?",
        r: "No manual do proprietário e no contrato de compra e venda. Se algum prazo não estiver claro, peça o esclarecimento por escrito." },
      { p: "Posso consertar por conta própria e cobrar depois?",
        r: "O mais seguro é acionar a construtora antes e aguardar a análise. Reparo feito antes disso pode dificultar a comprovação do defeito." },
      { p: "Revender o apartamento muda a garantia?",
        r: "Os termos dependem do contrato e da legislação. Ao vender ou comprar um imóvel usado, vale pedir o manual e os documentos de manutenção." },
      { p: "Posso tirar dúvidas sobre um apartamento da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para entender as etapas da compra e da entrega de um apartamento em São Carlos."
    },
    fontes: []
  },
  {
    id: "habite-se-sao-carlos",
    data: "6 de novembro de 2026",
    foto: "assets/img/blog/habite-se-fachada-edificio.jpg",
    fotoMini: "assets/img/blog/habite-se-fachada-edificio.jpg",
    alt: "Fachada do Edifício Treviso, da Marins Engenharia, na Rua José Bonifácio, vista da rua, com céu azul",
    titulo: "O que é o habite-se em São Carlos e por que ele importa na compra",
    resumo: "O que é o habite-se, quem o emite, quando ele sai e por que o comprador deve pedir esse documento antes de receber as chaves de um apartamento.",
    seo: {
      kw: "habite-se em São Carlos",
      meta: "Habite-se em São Carlos: o que é o documento, para que serve, quando sai e o que o comprador deve conferir antes de receber as chaves do apartamento.",
      categoria: "Comprar com segurança",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 6 de novembro de 2026"
    },
    resumoRapido: "O habite-se é o documento da prefeitura que atesta que a obra foi concluída de acordo com o projeto aprovado e pode ser ocupada. Ele é pedido pela construtora no fim da obra. Para o comprador, é um dos documentos que mostram que o prédio está regular. Vale perguntar se ele já saiu antes da entrega das chaves.",
    intro: "Perto do fim da obra, uma palavra aparece em quase toda conversa: habite-se. Muita gente sabe que é importante, mas não sabe exatamente o que ele comprova nem em que momento ele entra na compra. Este texto explica o documento em termos gerais, sem citar leis ou prazos, que dependem do município e do caso.",
    secoes: [
      {
        titulo: "O que é o habite-se",
        paragrafos: [
          "O habite-se é um documento emitido pela prefeitura. Ele atesta que a construção foi concluída conforme o projeto que havia sido aprovado e que o prédio está em condições de ser ocupado. Em outras palavras, é a autorização para que as pessoas passem a morar no edifício.",
          "Cada município tem seu nome e seu procedimento para esse documento. Em alguns lugares ele aparece com outra denominação. Em São Carlos, o caminho certo é perguntar à construtora e à prefeitura como o processo funciona."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Quem pede e quando",
        paragrafos: [
          "Quem solicita o habite-se é a construtora ou a incorporadora responsável pela obra. O pedido é feito quando a obra está concluída. A prefeitura então confere se o que foi construído corresponde ao projeto aprovado.",
          "Por isso o habite-se só pode ser pedido no final. Antes disso, a obra ainda está em andamento e não há o que atestar. O tempo de análise depende da prefeitura e do projeto, e a construtora é quem pode informar em que fase o pedido está."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Por que ele importa para quem compra",
        paragrafos: [
          "O comprador não emite o habite-se, mas depende dele. Um prédio sem o documento pode ter dificuldade para seguir etapas que vêm depois, como a averbação da construção na matrícula, que é feita no Cartório de Registro de Imóveis.",
          "Em compras com financiamento, o banco costuma pedir documentos que comprovem a regularidade da obra, e o habite-se costuma estar entre eles. Confirme com a instituição a lista exata, porque ela varia de banco para banco."
        ],
        bullets: [
          "Mostra que a obra foi concluída conforme o projeto aprovado.",
          "Ajuda a comprovar que o prédio pode ser ocupado.",
          "Costuma ser exigido em etapas de documentação e financiamento.",
          "Pode ser consultado antes da assinatura ou da entrega das chaves."
        ],
        callout: { tipo: "info", texto: "Habite-se não é o mesmo que a vistoria do apartamento. O habite-se atesta o prédio como um todo; a vistoria confere a sua unidade, item por item." }
      },
      {
        titulo: "O que perguntar à construtora",
        paragrafos: [
          "Antes de receber as chaves, faça perguntas objetivas e peça as respostas por escrito quando possível."
        ],
        bullets: [
          "O habite-se do prédio já foi emitido?",
          "Posso receber uma cópia do documento?",
          "Se ainda não saiu, em que fase está o pedido?",
          "A construção será averbada na matrícula, e quando?",
          "Quais documentos o banco vai exigir no meu caso?"
        ],
        callout: null
      },
      {
        titulo: "Depois do habite-se",
        paragrafos: [
          "Com o habite-se em mãos, as etapas seguintes podem andar: a averbação da construção, a individualização das matrículas dos apartamentos, quando for o caso, e a entrega das chaves. A ordem e o tempo de cada uma dependem do empreendimento e dos cartórios.",
          "Mesmo depois da entrega, guarde uma cópia do habite-se junto com a escritura e os demais documentos do imóvel. Ele pode ser pedido no futuro, em uma revenda ou em um financiamento."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Habite-se em resumo",
      colunas: ["Ponto", "Como funciona em geral"],
      linhas: [
        ["Quem emite", "A prefeitura do município onde o prédio está"],
        ["Quem pede", "A construtora ou a incorporadora, ao fim da obra"],
        ["O que atesta", "Que a obra foi concluída conforme o projeto aprovado e pode ser ocupada"],
        ["Para que o comprador usa", "Conferir a regularidade do prédio e apoiar a documentação e o financiamento"],
        ["Prazo e custo", "Dependem do município e do caso; confirme com a prefeitura e a construtora"]
      ],
      destaque: null
    },
    faq: [
      { p: "O que é o habite-se?",
        r: "É o documento da prefeitura que atesta que a obra foi concluída conforme o projeto aprovado e pode ser ocupada." },
      { p: "Quem pede o habite-se?",
        r: "A construtora ou a incorporadora responsável pela obra, quando ela é concluída. O comprador não precisa solicitá-lo." },
      { p: "Posso pedir uma cópia do habite-se antes de receber as chaves?",
        r: "Pode e vale a pena. Pergunte à construtora se o documento já foi emitido e peça uma cópia para guardar com os papéis do imóvel." },
      { p: "Habite-se e vistoria são a mesma coisa?",
        r: "Não. O habite-se atesta o prédio como um todo e é emitido pela prefeitura. A vistoria é a conferência que o comprador faz no próprio apartamento." },
      { p: "Posso tirar dúvidas sobre a compra de um apartamento da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre a compra",
      texto: "Fale com o time de vendas da Marins Engenharia para entender as etapas da compra de um apartamento em São Carlos."
    },
    fontes: []
  },

  {
    id: "fases-da-obra-predio-sao-carlos",
    data: "4 de novembro de 2026",
    foto: "assets/img/blog/fases-da-obra-predio.jpg",
    fotoMini: "assets/img/blog/fases-da-obra-predio.jpg",
    alt: "Fachada do Edifício Turim, da Marins Engenharia, na Rua São Joaquim, vista da esquina, com revestimento cinza e céu azul",
    titulo: "Fases da obra de um prédio em São Carlos: do terreno às chaves",
    resumo: "As etapas de uma obra de prédio residencial, da fundação ao habite-se, e como acompanhar o cronograma de um apartamento comprado na planta.",
    seo: {
      kw: "fases da obra de um prédio em São Carlos",
      meta: "Fases da obra de um prédio em São Carlos: da fundação ao habite-se, o que acontece em cada etapa e como acompanhar o cronograma do seu apartamento.",
      categoria: "Comprar com segurança",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 4 de novembro de 2026"
    },
    resumoRapido: "Uma obra de prédio segue uma sequência: projetos e aprovações, fundação, estrutura, vedação das paredes, instalações, revestimentos e acabamento, áreas comuns, vistorias e habite-se. As etapas se sobrepõem e o tempo de cada uma varia de obra para obra. Para acompanhar, peça o cronograma à construtora e visite o canteiro quando for permitido.",
    intro: "Quem compra um apartamento na planta costuma ouvir que a obra está na fundação, na estrutura ou no acabamento, sem saber o que cada fase significa. Entender a sequência ajuda a ler o cronograma, a perceber o que já avançou e a fazer perguntas melhores. Este texto descreve, de forma geral, como uma obra de prédio residencial costuma andar.",
    secoes: [
      {
        titulo: "Antes da obra: projetos e aprovações",
        paragrafos: [
          "A obra começa no papel. Há o projeto de arquitetura, o estrutural, o das instalações elétricas e hidráulicas e a aprovação nos órgãos competentes. Também entram a análise do terreno e a preparação do canteiro.",
          "Essa fase não aparece na rua, mas define o ritmo do resto. Projeto bem resolvido reduz mudanças durante a execução."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Fundação e estrutura",
        paragrafos: [
          "A fundação é a base que sustenta o prédio e depende do terreno e do projeto estrutural. Sobre ela sobe a estrutura, formada por pilares, vigas e lajes, que define a forma do edifício pavimento a pavimento.",
          "É a fase em que o prédio mais cresce à vista de quem passa. Também é a que mais depende de planejamento de materiais e de condições do tempo."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Ver a estrutura subir não significa que a obra está perto do fim. Boa parte do trabalho, como instalações e acabamento, ainda vem depois." }
      },
      {
        titulo: "Vedação e instalações",
        paragrafos: [
          "Com a estrutura pronta, as paredes são levantadas. Em paralelo, passam as tubulações de água, esgoto, gás e os eletrodutos da parte elétrica, que ficam dentro das paredes e dos pisos.",
          "É a fase de maior sobreposição entre equipes. Por isso a coordenação entre os projetos pesa tanto: um ponto de tomada ou de gás fora do lugar é caro de corrigir depois do revestimento."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Revestimentos, esquadrias e acabamento",
        paragrafos: [
          "Depois vêm o reboco, os pisos, as paredes dos banheiros e da cozinha, as janelas, as portas, as bancadas, a pintura e a instalação de louças, metais e luminárias.",
          "É nessa fase que o memorial descritivo vira realidade, e por isso ela merece atenção. Se você tem o memorial em mãos, compare o que está sendo instalado com o que foi descrito."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Áreas comuns, vistorias e habite-se",
        paragrafos: [
          "Perto do fim, a obra se concentra nas áreas comuns, como hall, garagem, elevador e fachada, e na limpeza geral. Ocorrem as vistorias técnicas internas, os testes das instalações e a regularização final junto à prefeitura, que resulta no habite-se.",
          "Só depois dessa regularização o prédio pode ser ocupado. A entrega das chaves e a vistoria do comprador vêm a seguir."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Como acompanhar o cronograma",
        paragrafos: [
          "As fases se sobrepõem e o tempo de cada uma muda de obra para obra, por isso desconfie de qualquer regra fixa. O caminho mais seguro é perguntar diretamente à construtora."
        ],
        bullets: [
          "Peça o cronograma da obra e pergunte como ele é atualizado.",
          "Pergunte em que fase o prédio está e o que vem a seguir.",
          "Verifique se a construtora envia fotos ou relatórios periódicos.",
          "Combine uma visita ao canteiro, se for permitido, respeitando as regras de segurança.",
          "Confirme no contrato o que acontece em caso de atraso ou de antecipação da entrega."
        ],
        callout: null
      },
      {
        titulo: "O que a Marins informa sobre cronograma",
        paragrafos: [
          "A Marins Engenharia atua em São Carlos há 25 anos e informa em seu site o compromisso com o adiantamento do cronograma, com edifícios entregues com até 4 meses de antecedência. Um exemplo de prédio da empresa é o Edifício Turim, na Rua São Joaquim, 1885, com 1 torre e 20 apartamentos de 57,27 m².",
          "Para saber o prazo e a fase de um empreendimento específico, fale com o time de vendas."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Fases da obra de um prédio em resumo",
      colunas: ["Fase", "O que acontece", "O que perguntar"],
      linhas: [
        ["Projetos e aprovações", "Projetos, análise do terreno e aprovações", "Quais aprovações já saíram?"],
        ["Fundação e estrutura", "Base, pilares, vigas e lajes", "Qual pavimento está em execução?"],
        ["Vedação e instalações", "Paredes e tubulações de água, gás e energia", "Como as instalações foram coordenadas?"],
        ["Revestimentos e acabamento", "Pisos, janelas, bancadas, pintura e louças", "Isso confere com o memorial descritivo?"],
        ["Áreas comuns e habite-se", "Hall, garagem, fachada, vistorias e regularização", "Quando a entrega das chaves será agendada?"]
      ],
      destaque: null
    },
    faq: [
      { p: "Quais são as fases de uma obra de prédio?",
        r: "Em geral: projetos e aprovações, fundação, estrutura, vedação das paredes, instalações, revestimentos e acabamento, áreas comuns, vistorias e habite-se. As etapas se sobrepõem." },
      { p: "Quanto tempo dura cada fase?",
        r: "Depende do projeto, do terreno e do ritmo da obra. Pergunte à construtora o cronograma específico do empreendimento." },
      { p: "O que é o habite-se?",
        r: "É o documento da prefeitura que atesta que a obra foi concluída conforme o projeto aprovado e pode ser ocupada." },
      { p: "Posso visitar a obra antes da entrega?",
        r: "Depende da política da construtora e de questões de segurança. Pergunte se há visitas acompanhadas ou relatórios com fotos." },
      { p: "Posso falar com a Marins sobre um apartamento?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos e as plantas disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "comparar-acabamento-construtoras-sao-carlos",
    data: "2 de novembro de 2026",
    foto: "assets/img/blog/comparar-acabamento-construtoras.webp",
    fotoMini: "assets/img/blog/comparar-acabamento-construtoras-mini.webp",
    alt: "Porta do elevador em aço escovado cercada por revestimento de placas de pedra marrom na garagem do Edifício Turim, da Marins Engenharia",
    titulo: "Como comparar acabamento entre construtoras em São Carlos",
    resumo: "Um roteiro para comparar o acabamento de apartamentos de construtoras diferentes: memorial descritivo, materiais, visita e perguntas que tiram a dúvida.",
    seo: {
      kw: "comparar acabamento entre construtoras em São Carlos",
      meta: "Comparar acabamento entre construtoras em São Carlos: como usar o memorial descritivo, o que olhar na visita e que perguntas fazer antes de decidir.",
      categoria: "Comprar com segurança",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 2 de novembro de 2026"
    },
    resumoRapido: "Folhetos e fotos de decoração não servem de base para comparar acabamento. O que vale é o memorial descritivo, que lista material, marca e especificação de cada item. Coloque os memoriais lado a lado, compare item por item e confirme na visita o que está escrito no papel. Quando o texto for vago, peça por escrito.",
    intro: "Duas construtoras podem anunciar apartamentos parecidos, com o mesmo número de quartos e a mesma metragem, e entregar acabamentos bem diferentes. Como o acabamento aparece no dia a dia e pesa na manutenção e na revenda, vale comparar com método. Este texto explica, de forma geral, o que olhar e o que perguntar.",
    secoes: [
      {
        titulo: "Comece pelo memorial descritivo",
        paragrafos: [
          "O memorial descritivo é o documento que lista os materiais e as especificações do apartamento e das áreas comuns. É nele que está escrito qual piso vai em cada cômodo, como são as esquadrias, o tipo de bancada e o que vem instalado na cozinha e nos banheiros.",
          "Peça o memorial de cada construtora que você estiver comparando e leia os dois com calma. Imagens de divulgação mostram a ideia do projeto, mas só o memorial descreve o que será entregue."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Se o memorial disser apenas 'revestimento cerâmico' ou 'piso de primeira linha', pergunte qual é o material e a especificação. Descrição vaga dificulta qualquer comparação." }
      },
      {
        titulo: "Os itens que mais mudam de um prédio para outro",
        paragrafos: [
          "Monte uma lista com os mesmos itens para todos os prédios. Assim a comparação deixa de ser uma impressão geral e vira uma tabela."
        ],
        bullets: [
          "Pisos e revestimentos de sala, quartos, cozinha e banheiros.",
          "Esquadrias: material, tipo de vidro e como abrem.",
          "Bancadas, pias e louças dos banheiros.",
          "Instalações previstas: pontos de ar-condicionado, gás encanado, tomadas e iluminação.",
          "Sacada com ou sem vidro e tipo de guarda-corpo.",
          "Áreas comuns: hall, elevador, piso da garagem e fachada."
        ],
        callout: null
      },
      {
        titulo: "Olhe também o que o memorial não mostra",
        paragrafos: [
          "Bom acabamento depende de execução, não só de material. Na visita, observe o alinhamento do revestimento, o rejunte, o encontro da parede com o teto, o funcionamento das janelas e o acabamento das áreas comuns.",
          "Se existir um apartamento decorado, lembre que ele mostra o conceito do projeto e pode incluir itens de decoração que não vêm no contrato. Se existir um prédio já entregue da mesma construtora, visitá-lo mostra como o acabamento se comporta com o tempo."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Acabamento tem custo de uso e de manutenção",
        paragrafos: [
          "Um material mais sofisticado nem sempre é a melhor escolha para quem vai morar ou alugar. Considere a limpeza, a durabilidade e a facilidade de reposição. Pergunte se as peças do acabamento continuam disponíveis no mercado, para o caso de precisar trocar uma delas depois.",
          "Pense também na revenda. Um acabamento coerente com o padrão do prédio e da região costuma ser mais fácil de explicar a outro comprador do que uma mistura de padrões."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Perguntas para levar na conversa",
        paragrafos: [
          "Leve a lista abaixo para cada construtora. As respostas, de preferência por escrito, fecham a comparação."
        ],
        bullets: [
          "O memorial descritivo completo está disponível? Posso levar para analisar?",
          "Quais itens podem ser trocados pelo comprador e até quando?",
          "Existe algum prédio entregue que eu possa visitar?",
          "O que o contrato diz sobre material equivalente, caso um item saia de linha?",
          "Como funciona a garantia dos acabamentos depois da entrega?"
        ],
        callout: null
      }
    ],
    tabela: {
      titulo: "Como comparar dois apartamentos item por item",
      colunas: ["Item", "O que anotar", "Onde confirmar"],
      linhas: [
        ["Pisos e revestimentos", "Material e especificação por cômodo", "Memorial descritivo e visita"],
        ["Esquadrias", "Material, tipo de vidro e abertura", "Memorial descritivo e visita"],
        ["Cozinha e banheiros", "Bancadas, louças e metais incluídos", "Memorial descritivo"],
        ["Instalações", "Pontos de gás, ar-condicionado e tomadas", "Planta e memorial"],
        ["Áreas comuns", "Hall, elevador, garagem e fachada", "Visita ao prédio"]
      ],
      destaque: null
    },
    faq: [
      { p: "Onde encontro a lista de materiais do apartamento?",
        r: "No memorial descritivo, que a construtora deve fornecer. Peça uma cópia e confira se ela cita material e especificação de cada item." },
      { p: "Posso confiar nas fotos do apartamento decorado?",
        r: "Elas mostram o conceito do projeto. Para saber o que será entregue, compare o decorado com o memorial descritivo e pergunte o que é decoração." },
      { p: "Vale a pena comparar o acabamento de prédios já entregues?",
        r: "Sim. Visitar um prédio pronto da construtora mostra a execução e o desgaste real dos materiais com o uso." },
      { p: "O comprador pode trocar itens do acabamento?",
        r: "Depende da construtora e da fase da obra. Pergunte antes de assinar quais itens podem ser alterados e até quando." },
      { p: "Posso falar com a Marins sobre um apartamento?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos e as plantas disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "seguranca-predial-portaria-remota-sao-carlos",
    data: "30 de outubro de 2026",
    foto: "assets/img/blog/seguranca-predial-portaria.webp",
    fotoMini: "assets/img/blog/seguranca-predial-portaria-mini.webp",
    alt: "Corredor de entrada do Edifício Trentino, da Marins Engenharia, com quadros na parede, iluminação linear no teto e parede de vidro ao lado",
    titulo: "Segurança predial: portaria remota e câmeras",
    resumo: "Como funcionam a portaria presencial e a portaria remota, o que as câmeras fazem e o que perguntar sobre segurança antes de comprar um apartamento.",
    seo: {
      kw: "segurança predial e portaria remota em São Carlos",
      meta: "Segurança predial em São Carlos: como funcionam portaria remota e câmeras, o que cada uma resolve e o que perguntar antes de comprar um apartamento.",
      categoria: "Morar em condomínio",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 30 de outubro de 2026"
    },
    resumoRapido: "Portaria presencial tem uma pessoa no local. Portaria remota usa câmeras, interfones e uma central que atende à distância. Nenhum modelo é melhor em qualquer prédio: depende do tamanho, do custo e das regras de uso. Antes de comprar, pergunte como a entrada é controlada, quem tem acesso às imagens e como é a manutenção dos equipamentos.",
    intro: "Segurança é um dos primeiros assuntos de quem escolhe onde morar. Em prédio residencial, ela depende de três coisas: como a entrada é controlada, quais equipamentos existem e como os moradores usam tudo isso no dia a dia. Este texto explica, de forma geral, como funcionam a portaria presencial, a portaria remota e as câmeras, e o que vale perguntar durante a visita.",
    secoes: [
      {
        titulo: "Portaria presencial e portaria remota",
        paragrafos: [
          "Na portaria presencial, um funcionário fica no prédio, recebe visitantes e entregas e libera a entrada. Na portaria remota, essa função é feita por uma central à distância, com câmeras, interfone e controle de acesso por tecnologia.",
          "Os dois modelos podem funcionar bem. A diferença está no que muda para o morador: presença física de alguém no hall de um lado, e custo e procedimentos de acesso do outro."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que a portaria remota costuma envolver",
        paragrafos: [
          "Cada condomínio contrata o serviço de um jeito. Em geral, o sistema reúne alguns itens, e vale confirmar quais deles existem no prédio que você está visitando."
        ],
        bullets: [
          "Câmeras na entrada, na garagem e nas áreas comuns, com imagens monitoradas pela central.",
          "Interfone ligado à central ou ao aplicativo do morador.",
          "Controle de acesso de moradores, por chave, cartão, controle remoto ou biometria.",
          "Regras para entregas, visitantes e prestadores de serviço.",
          "Atendimento da central em caso de alarme ou ocorrência."
        ],
        callout: { tipo: "info", texto: "Pergunte também o que acontece quando falta energia ou a internet cai. O sistema precisa ter uma alternativa de funcionamento nesses casos." }
      },
      {
        titulo: "O que as câmeras fazem e o que não fazem",
        paragrafos: [
          "Câmeras ajudam a registrar quem entra e sai e a esclarecer ocorrências depois que elas acontecem. Elas também têm efeito dissuasório, porque quem circula sabe que está sendo filmado.",
          "Câmera sozinha não impede uma entrada indevida. Ela funciona junto com o controle de acesso e com bons hábitos dos moradores, como não segurar o portão para desconhecidos."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Privacidade e uso das imagens",
        paragrafos: [
          "As imagens mostram a rotina dos moradores, então o condomínio precisa definir quem pode vê-las e por quanto tempo elas ficam guardadas. Essas regras costumam constar no regimento interno ou em decisão de assembleia.",
          "Pergunte à administração quem tem acesso às gravações e como um morador pode pedir uma imagem em caso de ocorrência."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que perguntar antes de comprar",
        paragrafos: [
          "Na visita, observe a entrada, a garagem e o hall. Veja se há portão de pedestres e de veículos, como é a iluminação e onde ficam as câmeras e o interfone.",
          "Converse com a administração ou com moradores sobre o funcionamento real do sistema. Também confirme quanto a segurança pesa na taxa mensal, porque um serviço mais completo costuma custar mais."
        ],
        bullets: [
          "Como é controlada a entrada de pessoas e de veículos.",
          "Se existe funcionário no local ou central à distância.",
          "Onde ficam as câmeras e quem acessa as imagens.",
          "Como funcionam entregas e visitas, inclusive à noite.",
          "Quem faz a manutenção dos equipamentos e com que frequência."
        ],
        callout: null
      }
    ],
    tabela: {
      titulo: "Portaria presencial e portaria remota lado a lado",
      colunas: ["Ponto", "Portaria presencial", "Portaria remota"],
      linhas: [
        ["Quem atende", "Funcionário no prédio", "Central à distância"],
        ["Recebimento de entregas", "Feito no local pelo funcionário", "Depende da regra do condomínio"],
        ["Controle de acesso", "Funcionário e equipamentos", "Equipamentos e central"],
        ["Custo no condomínio", "Inclui a equipe no prédio", "Costuma envolver contrato e equipamentos"],
        ["Ponto de atenção", "Cobertura em trocas de turno", "Energia e internet funcionando"]
      ],
      destaque: null
    },
    faq: [
      { p: "Portaria remota é mais segura que portaria presencial?",
        r: "Depende do prédio. A segurança vem do conjunto: controle de acesso, equipamentos, manutenção e comportamento dos moradores." },
      { p: "As câmeras do condomínio podem gravar as áreas comuns?",
        r: "Em geral sim, desde que o condomínio defina as regras de uso das imagens. Confirme no regimento interno ou com a administração." },
      { p: "Quem paga a portaria remota?",
        r: "O custo entra na taxa de condomínio, rateado entre as unidades, assim como a portaria presencial." },
      { p: "O que fazer quando o sistema de acesso falha?",
        r: "Avise a administração e pergunte qual é o procedimento previsto. Um bom condomínio mantém uma alternativa para esses casos." },
      { p: "Posso falar com a Marins sobre um apartamento?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos e as plantas disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "reforma-em-apartamento-condominio-sao-carlos",
    data: "28 de outubro de 2026",
    foto: "assets/img/blog/reforma-no-condominio-regras.webp",
    fotoMini: "assets/img/blog/reforma-no-condominio-regras-mini.webp",
    alt: "Hall do Edifício Turim, da Marins Engenharia, com parede de tijolinho, caixas de correio, quadro e mesa de apoio com plantas",
    titulo: "Reforma em apartamento: o que o condomínio permite",
    resumo: "O que costuma exigir autorização do condomínio antes de uma reforma, quais documentos pedir e como evitar problemas com vizinhos e com a estrutura do prédio.",
    seo: {
      kw: "reforma em apartamento no condomínio em São Carlos",
      meta: "Reforma em apartamento no condomínio em São Carlos: o que a convenção costuma limitar, o que exige autorização e como se organizar antes da obra.",
      categoria: "Morar em condomínio",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 28 de outubro de 2026"
    },
    resumoRapido: "Quem reforma um apartamento precisa seguir a convenção e o regimento interno do condomínio. Paredes estruturais, fachada e áreas comuns não podem ser alteradas por conta própria. Antes da obra, leia as regras, avise a administração, combine horários de trabalho e guarde os documentos do projeto.",
    intro: "Apartamento é propriedade sua, mas o prédio é de todos. Por isso, uma reforma que parece simples dentro de casa pode mexer em estrutura, fachada, barulho e segurança dos vizinhos. Este texto explica, de forma geral, o que costuma ser permitido, o que costuma exigir autorização e como se organizar antes de chamar a primeira equipe de obra.",
    secoes: [
      {
        titulo: "Onde estão as regras",
        paragrafos: [
          "As regras de cada prédio ficam na convenção do condomínio e no regimento interno. A convenção define direitos e deveres dos moradores. O regimento detalha o dia a dia, como horários de obra e uso do elevador.",
          "Peça uma cópia dos dois documentos à administração antes de contratar qualquer serviço. Cada condomínio tem regras próprias, e o que vale em um prédio pode não valer em outro."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que costuma exigir autorização",
        paragrafos: [
          "Em geral, mudanças que afetam a estrutura, a fachada ou as instalações comuns precisam de aprovação. Mudanças apenas internas e de acabamento costumam ser mais simples, mas ainda pedem aviso."
        ],
        bullets: [
          "Retirada ou abertura de paredes, que pode atingir a estrutura do prédio.",
          "Alteração de janelas, sacadas e esquadrias visíveis na fachada.",
          "Mudança em tubulações, prumadas de água, esgoto e gás que atendem mais de uma unidade.",
          "Instalação de equipamentos externos, como aparelhos de ar-condicionado, em locais não previstos.",
          "Troca de piso, que pode exigir manta acústica conforme o regimento."
        ],
        callout: { tipo: "alerta", texto: "Antes de mexer em qualquer parede, peça a um engenheiro ou arquiteto que confirme se ela é estrutural. Essa análise deve constar em documento assinado." }
      },
      {
        titulo: "O que conferir antes de começar",
        paragrafos: [
          "Com as regras em mãos, avise a administração por escrito. Informe o tipo de obra, as datas previstas e a empresa ou o profissional que vai executar o serviço.",
          "Muitos condomínios pedem o registro de responsabilidade técnica do profissional. Pergunte se o seu pede e guarde o documento com o projeto."
        ],
        bullets: [
          "Cópia da convenção e do regimento interno.",
          "Comunicação por escrito à administração, com o protocolo de recebimento.",
          "Projeto ou descrição da obra e dados do responsável técnico.",
          "Horários permitidos para barulho e para entrada de material e entulho.",
          "Regras de uso do elevador e da área de descarga."
        ],
        callout: null
      },
      {
        titulo: "Convivência com os vizinhos",
        paragrafos: [
          "Obra gera barulho, poeira e movimento de pessoas. Avisar os vizinhos mais próximos com antecedência evita reclamações e mostra respeito pelo prédio.",
          "Combine com a equipe a limpeza diária das áreas comuns e a proteção do elevador e do hall. Danos às áreas comuns costumam ser de responsabilidade de quem faz a obra."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Reforma e revenda",
        paragrafos: [
          "Quem vende um apartamento reformado pode ser questionado sobre as alterações feitas. Guardar a autorização do condomínio, o projeto e o documento do profissional ajuda a mostrar que a obra foi feita com regularidade.",
          "Em um apartamento novo, o memorial descritivo da construtora é a referência do que foi entregue. Compare o que pretende alterar com ele e com a planta, para saber o que está mudando em relação ao original."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Reformas que alteram a estrutura ou a fachada, sem autorização, podem gerar notificação do condomínio e a obrigação de desfazer a obra." }
      }
    ],
    tabela: {
      titulo: "Tipos de reforma e o cuidado que pedem",
      colunas: ["Tipo de obra", "Costuma exigir", "Cuidado principal"],
      linhas: [
        ["Pintura e acabamentos internos", "Aviso à administração", "Respeitar horários de obra"],
        ["Troca de piso", "Aviso e, às vezes, isolamento acústico", "Confirmar a regra do regimento sobre ruído"],
        ["Mudança de parede", "Análise técnica e autorização", "Confirmar que a parede não é estrutural"],
        ["Alteração de janela ou sacada", "Autorização do condomínio", "Manter o padrão da fachada"],
        ["Mudança em tubulações comuns", "Autorização e responsável técnico", "Não afetar os vizinhos"]
      ],
      destaque: null
    },
    faq: [
      { p: "Preciso avisar o condomínio para pintar o apartamento?",
        r: "Em geral basta avisar a administração e respeitar os horários de obra. Confirme no regimento interno do seu prédio." },
      { p: "Posso derrubar uma parede da sala?",
        r: "Só depois de confirmar com um profissional habilitado que a parede não é estrutural e de obter a autorização do condomínio, quando exigida." },
      { p: "Quem responde por danos causados na obra?",
        r: "Em geral, quem faz a reforma responde pelos danos às áreas comuns e a outros apartamentos. Guarde a documentação e combine isso com a equipe contratada." },
      { p: "Existe horário permitido para reformas?",
        r: "O regimento interno costuma definir dias e horários de barulho. Peça o documento à administração antes de marcar a obra." },
      { p: "Posso falar com a Marins sobre um apartamento novo?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre o apartamento",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos e as plantas disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "apartamento-compacto-sao-carlos",
    data: "26 de outubro de 2026",
    foto: "assets/img/blog/apartamento-compacto-sacada.webp",
    fotoMini: "assets/img/blog/apartamento-compacto-sacada-mini.webp",
    alt: "Sacada envidraçada de apartamento do Edifício Trento, com mesa redonda de vidro, duas banquetas e painel de folhagens na parede",
    titulo: "Apartamento compacto em São Carlos: para quem funciona",
    resumo: "Para quem o apartamento compacto funciona bem, o que conferir na planta e quando vale escolher uma metragem maior.",
    seo: {
      kw: "apartamento compacto em São Carlos",
      meta: "Apartamento compacto em São Carlos: para quem funciona, o que conferir na planta e quando é melhor escolher uma metragem maior.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 26 de outubro de 2026"
    },
    resumoRapido: "O apartamento compacto funciona bem para quem passa pouco tempo em casa, mora sozinho ou em casal e prefere um custo mensal menor. Ele serve menos para quem trabalha em casa, recebe visitas com frequência ou espera aumentar a família. Mais importante que a metragem é o aproveitamento da planta.",
    intro: "Apartamentos de 38 a 45 m² são comuns em prédios novos e atraem quem quer morar bem sem pagar por espaço que não usa. Mas compacto não serve para todo mundo. Este texto ajuda a decidir se esse formato combina com a sua rotina.",
    secoes: [
      {
        titulo: "Para quem o formato funciona",
        paragrafos: [
          "O apartamento compacto costuma funcionar para quem mora sozinho ou em casal, passa boa parte do dia fora e usa a casa principalmente para dormir, comer e descansar.",
          "Também atende quem quer um imóvel de custo mensal menor, já que condomínio, energia e limpeza tendem a acompanhar o tamanho da unidade."
        ],
        bullets: [
          "Quem mora sozinho ou em casal.",
          "Quem passa a maior parte do dia fora de casa.",
          "Quem prefere gastar menos com manutenção e limpeza.",
          "Quem busca um primeiro imóvel com orçamento mais enxuto."
        ],
        callout: null
      },
      {
        titulo: "Quando ele pode não funcionar",
        paragrafos: [
          "Quem trabalha em casa todos os dias precisa de um canto fixo para a mesa de trabalho, e em plantas menores esse espaço disputa lugar com a sala.",
          "Se a família pretende crescer em poucos anos, ou se há visitas frequentes para dormir, uma planta com dois dormitórios tende a ser mais prática."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Pense no que a casa vai ser daqui a alguns anos, e não só hoje. Trocar de imóvel tem custos de venda, documentação e mudança." }
      },
      {
        titulo: "O que conferir na planta",
        paragrafos: [
          "Em planta pequena, a distribuição pesa mais que o número de metros. Confira como os ambientes se conectam e se há onde guardar as coisas."
        ],
        bullets: [
          "Circulação livre entre cozinha, sala e quarto, sem corredores que desperdiçam área.",
          "Parede livre para encostar sofá, estante e armários.",
          "Janelas que garantam luz e ventilação à sala e ao quarto.",
          "Área de serviço onde caiba a máquina de lavar.",
          "Sacada ou varanda que amplie a sala no uso diário."
        ],
        callout: null
      },
      {
        titulo: "Como aproveitar bem o espaço",
        paragrafos: [
          "Móveis planejados e peças que fazem dupla função ajudam muito. Uma bancada ou balcão americano separa a cozinha da sala sem fechar o ambiente.",
          "Uma sacada envidraçada, como a da foto deste texto, pode virar um canto de refeição ou de leitura, sem ocupar a sala."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Exemplos de plantas compactas da Marins",
        paragrafos: [
          "Segundo os dados da Marins Engenharia, o Edifício Ferretto, na Rua Riachuelo, 907, tem apartamentos de 38,22 m² com uma suíte, balcão americano, sala, cozinha com cooktop elétrico, área de serviço e uma vaga de garagem. O Edifício Trento, na Rua Padre Teixeira, 1680, tem apartamentos de 42,00 m² com uma suíte e sacada com vidro na fachada, e o Edifício Trivoli, na Rua São Joaquim, 2225, de 42,49 m².",
          "Os três estão vendidos. Entre os edifícios da Marins, o Trentino, na Rua Padre Teixeira, 1456, é o que tem apartamentos à venda atualmente, com 64,52 m², dois dormitórios, sendo uma suíte, e varanda gourmet."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Apartamento compacto: quando funciona e quando não",
      colunas: ["Perfil", "Funciona bem quando", "Pede atenção quando"],
      linhas: [
        ["Mora sozinho ou em casal", "A rotina é quase toda fora de casa", "Há visitas frequentes para dormir"],
        ["Trabalho", "O trabalho é presencial", "Trabalha em casa e precisa de canto fixo"],
        ["Orçamento", "Quer custo mensal menor", "Precisa de muito espaço para guardar"],
        ["Futuro", "Pretende ficar poucos anos ou manter o imóvel", "Pretende aumentar a família em breve"]
      ],
      destaque: null
    },
    faq: [
      { p: "Quantos metros tem um apartamento compacto?",
        r: "Não há uma regra única. Neste texto, tratamos como compactos os apartamentos de cerca de 38 a 45 m², com um dormitório." },
      { p: "Apartamento compacto é bom para morar sozinho?",
        r: "Em geral sim, se a planta for bem aproveitada e a rotina não exigir muito espaço dentro de casa." },
      { p: "Dá para trabalhar em casa em um apartamento compacto?",
        r: "Dá, desde que haja um canto para mesa e cadeira com luz natural. Confira isso na planta antes de decidir." },
      { p: "A planta compacta dificulta a revenda?",
        r: "Depende do perfil de quem procura o imóvel. Localização, planta e estado de conservação pesam na decisão, e não há garantia de prazo ou de valorização." },
      { p: "Como falar com a Marins sobre os apartamentos disponíveis?",
        r: "O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça o Edifício Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para saber quais apartamentos estão disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "morar-perto-do-trabalho-sao-carlos",
    data: "23 de outubro de 2026",
    foto: "assets/img/blog/morar-perto-do-trabalho.webp",
    fotoMini: "assets/img/blog/morar-perto-do-trabalho-mini.webp",
    alt: "Vista de cima de telhados e edifícios residenciais de São Carlos sob céu azul, em foto da galeria do Edifício Ana Terra",
    titulo: "Morar perto do trabalho em São Carlos: a conta de tempo e custo",
    resumo: "Como comparar o apartamento perto do trabalho com um mais distante: tempo no trajeto, gasto com transporte e o que muda na rotina.",
    seo: {
      kw: "morar perto do trabalho em São Carlos",
      meta: "Morar perto do trabalho em São Carlos: como somar tempo de trajeto, custo com transporte e rotina antes de escolher o apartamento.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 23 de outubro de 2026"
    },
    resumoRapido: "Morar perto do trabalho reduz o tempo de trajeto e pode reduzir o gasto com transporte. Para comparar com um imóvel mais distante, some o tempo diário de ida e volta, o custo mensal do deslocamento e o que o bairro oferece no dia a dia. A conta é pessoal e muda conforme a rotina de cada família.",
    intro: "Na hora de escolher um apartamento, o endereço costuma pesar tanto quanto a planta. Para quem trabalha na cidade, a distância até o trabalho entra na rotina todos os dias. Este texto mostra como fazer essa conta com os seus próprios números, sem promessa de economia.",
    secoes: [
      {
        titulo: "O tempo que o trajeto toma",
        paragrafos: [
          "Comece medindo o trajeto real, no horário em que você costuma sair e voltar. Teste em um dia de semana comum, e não num domingo, porque o trânsito muda ao longo do dia.",
          "Multiplique o tempo de ida e volta pelos dias de trabalho no mês. O resultado mostra quantas horas por mês vão para o deslocamento. Essas horas podem ser trocadas por descanso, estudo ou tempo com a família."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O custo do deslocamento",
        paragrafos: [
          "Quem vai de carro gasta com combustível, estacionamento e manutenção. Quem vai de ônibus gasta com a passagem. Quem vai a pé ou de bicicleta gasta pouco, mas depende do clima e da segurança do caminho.",
          "Some esses valores num mês e compare entre os imóveis que você está avaliando. Use os preços que você paga hoje, sem estimativas de terceiros."
        ],
        bullets: [
          "Combustível e estacionamento, se o trajeto for de carro.",
          "Passagem, se for de ônibus.",
          "Desgaste do veículo e manutenção.",
          "Possibilidade de dispensar um segundo carro."
        ],
        callout: null
      },
      {
        titulo: "O que mais muda quando se mora perto",
        paragrafos: [
          "A proximidade também afeta a rotina fora do horário de trabalho. Morar perto pode facilitar voltar para almoçar em casa, resolver uma tarefa no meio do dia ou sair mais tarde de manhã.",
          "Por outro lado, quem mora perto do centro ou de uma avenida movimentada pode conviver com mais barulho. Vale visitar o imóvel em horários diferentes, inclusive à noite."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Visite o apartamento no horário em que você estaria em casa. Assim você percebe o barulho, a iluminação da rua e o movimento da vizinhança." }
      },
      {
        titulo: "Quando morar mais longe faz sentido",
        paragrafos: [
          "Nem sempre o imóvel mais próximo do trabalho é o melhor. Um apartamento mais distante pode oferecer planta maior, rua mais tranquila ou preço mais adequado ao orçamento.",
          "Se a família tem duas pessoas trabalhando em lugares diferentes, o ideal é calcular o trajeto das duas e procurar o ponto que equilibra os dois."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Um exemplo de localização da Marins",
        paragrafos: [
          "Segundo os dados da Marins Engenharia, o Edifício Ferretto fica na Rua Riachuelo, 907, e tem apartamentos de 38,22 m² com uma suíte e uma vaga de garagem. O Ferretto está vendido.",
          "A Marins tem edifícios em endereços diferentes de São Carlos, como a Rua Padre Teixeira, a Rua São Joaquim e a Rua José Bonifácio. Para saber como cada endereço se encaixa no seu trajeto, o melhor caminho é fazer o percurso até o trabalho a partir dele. O Edifício Trentino, na Rua Padre Teixeira, 1456, é o que tem apartamentos à venda atualmente."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "A conta de morar perto do trabalho",
      colunas: ["Ponto", "Como medir", "Por quê"],
      linhas: [
        ["Tempo", "Ida e volta no horário real, vezes os dias de trabalho", "Mostra as horas do mês gastas no trajeto"],
        ["Custo", "Combustível, estacionamento ou passagem do mês", "Permite comparar imóveis com números seus"],
        ["Rotina", "Almoço em casa, serviços e comércio por perto", "Afeta o dia a dia além do trajeto"],
        ["Ambiente", "Visita em horários diferentes", "Revela barulho e movimento da região"]
      ],
      destaque: null
    },
    faq: [
      { p: "Morar perto do trabalho compensa?",
        r: "Depende da sua rotina. Some o tempo e o custo do trajeto e compare com o que o outro imóvel oferece em planta, preço e tranquilidade." },
      { p: "Como medir o tempo de trajeto antes de comprar?",
        r: "Faça o percurso real no horário em que você sai e volta do trabalho, em dias de semana comuns." },
      { p: "Morar perto do trabalho dispensa o carro?",
        r: "Em alguns casos sim, se o trajeto puder ser feito a pé, de bicicleta ou de ônibus. Avalie também as outras atividades da família." },
      { p: "Morar perto do centro tem desvantagens?",
        r: "Pode haver mais barulho e movimento. Visite o imóvel em horários diferentes para avaliar." },
      { p: "Como falar com a Marins sobre os apartamentos disponíveis?",
        r: "O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça o Edifício Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para saber quais apartamentos estão disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "apartamento-estudante-usp-ufscar-sao-carlos",
    data: "21 de outubro de 2026",
    foto: "assets/img/blog/apartamento-estudante-sao-carlos.webp",
    fotoMini: "assets/img/blog/apartamento-estudante-sao-carlos-mini.webp",
    alt: "Entrada do Edifício Ferretto, na Rua Riachuelo, com muro cinza, portão de garagem, portão de pedestres e canteiro com plantas",
    titulo: "Apartamento para estudante da USP e da UFSCar em São Carlos",
    resumo: "O que avaliar ao escolher um apartamento para estudar em São Carlos: tamanho, rotina, custos e o que conferir antes de comprar ou alugar.",
    seo: {
      kw: "apartamento para estudante em São Carlos",
      meta: "Apartamento para estudante em São Carlos: o que avaliar em tamanho, rotina e custos antes de comprar ou alugar perto da USP e da UFSCar.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 21 de outubro de 2026"
    },
    resumoRapido: "Para quem estuda na USP ou na UFSCar, o melhor apartamento costuma ser o que cabe na rotina: trajeto simples até a aula, um cômodo para dormir e estudar, cozinha funcional e custo mensal previsível. Metragem grande importa menos do que planta bem aproveitada e condomínio que a família consegue sustentar.",
    intro: "São Carlos recebe estudantes de vários lugares, e muitas famílias pensam em comprar um apartamento para o filho ou a filha em vez de pagar aluguel por anos. Este texto lista o que avaliar nesse caso, sem prometer retorno e sem atalhos.",
    secoes: [
      {
        titulo: "Comece pela rotina, não pela metragem",
        paragrafos: [
          "Um estudante passa boa parte do dia fora de casa. O apartamento serve para dormir, comer, estudar e descansar. Isso reduz a necessidade de espaço e aumenta o peso de outros fatores.",
          "Antes de olhar planta, defina como será o dia: se o trajeto até a aula será feito a pé, de ônibus, de bicicleta ou de carro, e se haverá visitas ou colegas dividindo o espaço."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que um apartamento compacto precisa ter",
        paragrafos: [
          "Em plantas menores, o aproveitamento conta mais que o tamanho. Alguns itens fazem diferença para quem mora e estuda no mesmo lugar."
        ],
        bullets: [
          "Um canto com luz natural e tomada para a mesa de estudo.",
          "Cozinha que permita cozinhar de verdade, mesmo que integrada à sala.",
          "Área de serviço ou espaço para lavar e secar roupa.",
          "Armários ou parede livre para guardar roupas e livros.",
          "Ventilação e janelas que permitam ficar em casa sem calor excessivo."
        ],
        callout: null
      },
      {
        titulo: "A conta mensal além do preço do imóvel",
        paragrafos: [
          "Quem compra para o filho estudar precisa somar as despesas fixas: condomínio, IPTU, energia, água, internet e manutenção. O condomínio é rateado entre as unidades e varia conforme o prédio, por isso vale pedir a previsão de despesas antes de decidir.",
          "Se a ideia é alugar o apartamento quando o estudo terminar, ou dividir com colegas, converse antes com a administração do prédio sobre as regras de uso e de locação."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Antes de comprar pensando em renda de aluguel, consulte a convenção do condomínio. Ela define o que é permitido." }
      },
      {
        titulo: "Comprar ou alugar durante a graduação",
        paragrafos: [
          "O aluguel dá flexibilidade, principalmente se o curso for curto ou se houver chance de mudar de cidade. A compra faz sentido quando a família já planeja manter o imóvel por mais tempo e consegue arcar com as despesas.",
          "Nenhuma das duas opções garante retorno financeiro. A decisão deve caber no orçamento da família e no tempo que ela pretende ficar com o apartamento."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Exemplos de plantas compactas da Marins",
        paragrafos: [
          "Segundo os dados da Marins Engenharia, o Edifício Ferretto, na Rua Riachuelo, 907, tem apartamentos de 38,22 m² com uma suíte, balcão americano, sala, cozinha com cooktop elétrico, área de serviço e uma vaga de garagem. O Edifício Trento, na Rua Padre Teixeira, 1680, tem apartamentos de 42,00 m² com uma suíte, e o Edifício Trivoli, na Rua São Joaquim, 2225, de 42,49 m².",
          "A foto que abre este texto mostra a entrada do Ferretto. Os três edifícios estão vendidos. Entre os edifícios da Marins, o Trentino, na Rua Padre Teixeira, 1456, é o que tem apartamentos à venda atualmente, com 64,52 m² e dois dormitórios, sendo uma suíte."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Quem quiser conhecer uma planta com dois dormitórios, que permite dividir o apartamento, pode falar com o time de vendas sobre o Trentino." }
      }
    ],
    tabela: {
      titulo: "O que pesa na escolha para estudante",
      colunas: ["Ponto", "O que avaliar", "Por quê"],
      linhas: [
        ["Planta", "Aproveitamento do espaço e canto de estudo", "A casa é também lugar de estudar"],
        ["Rotina", "Trajeto até a aula e serviços por perto", "Define o tempo gasto no dia a dia"],
        ["Custos", "Condomínio, IPTU, energia, água e internet", "A conta mensal vai além do preço do imóvel"],
        ["Regras", "Convenção sobre locação e uso", "Importa se o imóvel for alugado depois"]
      ],
      destaque: null
    },
    faq: [
      { p: "Um apartamento de um dormitório basta para estudante?",
        r: "Para uma pessoa só, em geral sim. Se a ideia é dividir com colegas, uma planta com dois dormitórios costuma ser mais prática." },
      { p: "Vale comprar um apartamento para o filho estudar?",
        r: "Depende do orçamento e do tempo que a família pretende manter o imóvel. Compare com o custo do aluguel no mesmo período, sem contar com retorno garantido." },
      { p: "Preciso de vaga de garagem?",
        r: "Depende do meio de transporte. Se o estudante não vai ter carro, a vaga pode ser dispensável, mas pode fazer falta numa futura revenda." },
      { p: "Posso alugar o apartamento depois da formatura?",
        r: "Em geral sim, mas confira a convenção do condomínio, que pode ter regras sobre locação." },
      { p: "Como falar com a Marins sobre os apartamentos disponíveis?",
        r: "O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça o Edifício Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para saber quais apartamentos estão disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "vaga-garagem-coberta-descoberta-sao-carlos",
    data: "19 de outubro de 2026",
    foto: "assets/img/blog/vaga-garagem-coberta-descoberta.webp",
    fotoMini: "assets/img/blog/vaga-garagem-coberta-descoberta-mini.webp",
    alt: "Garagem do Edifício Trentino, com piso de bloco intertravado, pilares com faixas amarelas e pretas e vagas demarcadas sob o prédio",
    titulo: "Vaga de garagem coberta ou descoberta em São Carlos",
    resumo: "Diferenças entre vaga coberta e descoberta, o que conferir na matrícula e na visita e como a escolha pesa no dia a dia em São Carlos.",
    seo: {
      kw: "vaga de garagem coberta ou descoberta em São Carlos",
      meta: "Vaga de garagem coberta ou descoberta em São Carlos: diferenças, o que conferir na matrícula e na visita antes de comprar um apartamento.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 19 de outubro de 2026"
    },
    resumoRapido: "A vaga coberta protege o carro de sol e chuva. A descoberta costuma ser mais simples e fica ao ar livre. Além da cobertura, vale conferir se a vaga é fixa ou sorteada, se é individual ou presa a outra, as medidas e a manobra de entrada e saída.",
    intro: "Na hora de comprar um apartamento, a vaga de garagem entra na conta quase sem ser notada. Mas coberta ou descoberta, fixa ou sorteada, a diferença aparece todos os dias. Este texto explica cada caso e lista o que verificar.",
    secoes: [
      {
        titulo: "O que muda entre vaga coberta e descoberta",
        paragrafos: [
          "A vaga coberta fica sob uma laje, um telhado ou o próprio corpo do prédio. A descoberta fica ao ar livre, exposta a sol, chuva e queda de folhas.",
          "A cobertura protege a pintura e os bancos do carro e facilita carregar compras em dia de chuva. Em compensação, a descoberta pode ser mais ventilada e mais clara."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Vaga fixa, sorteada ou presa",
        paragrafos: [
          "Cobertura não é o único ponto. O modo como a vaga é atribuída ao apartamento também pesa."
        ],
        bullets: [
          "Vaga fixa: está ligada ao apartamento e sempre é a mesma.",
          "Vaga sorteada: muda conforme o sorteio definido pelo condomínio.",
          "Vaga presa ou dupla: uma vaga fica atrás da outra, e quem está à frente precisa sair para liberar a de trás."
        ],
        callout: { tipo: "info", texto: "Confira na matrícula do imóvel e na convenção do condomínio como a vaga é descrita e se ela faz parte da unidade." }
      },
      {
        titulo: "O que conferir na visita",
        paragrafos: [
          "Vá até a garagem e observe, de preferência com o seu carro ou com as medidas dele em mãos."
        ],
        bullets: [
          "Largura e comprimento da vaga e se há folga para abrir as portas.",
          "Espaço de manobra no corredor e na rampa de acesso.",
          "Pilares próximos da vaga e a sinalização.",
          "Iluminação e câmeras.",
          "Piso e escoamento da água de chuva.",
          "Distância até o elevador ou a escada."
        ],
        callout: null
      },
      {
        titulo: "Como a escolha pesa no dia a dia",
        paragrafos: [
          "Quem sai e volta muitas vezes por dia tende a valorizar uma vaga de acesso fácil, mesmo que descoberta. Quem deixa o carro parado por longos períodos costuma dar mais peso à cobertura.",
          "Quem tem mais de um carro deve conferir se o apartamento tem direito a mais de uma vaga. Nem todo apartamento tem."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Exemplos nos edifícios da Marins",
        paragrafos: [
          "Segundo os dados da Marins Engenharia, o apartamento do Edifício Ferretto, na Rua Riachuelo, 907, tem 01 vaga de garagem.",
          "A foto que abre este texto mostra a garagem do Edifício Trentino, na Rua Padre Teixeira, 1456, com piso de bloco intertravado e vagas demarcadas sob o prédio. Para saber como as vagas são distribuídas em cada edifício, o caminho é falar com o time de vendas."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Entre os edifícios da Marins, o Trentino é o que tem apartamentos à venda atualmente." }
      }
    ],
    tabela: {
      titulo: "Vaga coberta e vaga descoberta",
      colunas: ["Ponto", "Coberta", "Descoberta"],
      linhas: [
        ["Proteção", "Contra sol e chuva", "Exposta ao tempo"],
        ["Ventilação e luz", "Depende do projeto", "Em geral boas"],
        ["Limpeza do carro", "Menos poeira e folhas", "Mais exposição"],
        ["O que conferir", "Altura livre e iluminação", "Piso, drenagem e sombra"]
      ],
      destaque: null
    },
    faq: [
      { p: "Vaga coberta é sempre melhor?",
        r: "Depende do uso. A cobertura protege o carro, mas o acesso, a medida e a manobra também contam." },
      { p: "Como saber se a vaga é minha?",
        r: "Confira a descrição da vaga na matrícula do imóvel e na convenção do condomínio." },
      { p: "Posso alugar ou vender a vaga separada?",
        r: "Depende da matrícula e das regras do condomínio. Consulte a convenção antes de qualquer negociação." },
      { p: "Vaga de garagem muda o valor do condomínio?",
        r: "O condomínio é rateado conforme as regras da convenção. Para saber como ele é calculado, consulte a convenção do prédio." },
      { p: "Como saber quantas vagas tem o apartamento do Trentino?",
        r: "O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça a garagem do Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para agendar uma visita aos apartamentos disponíveis em São Carlos."
    },
    fontes: []
  },
  {
    id: "varanda-gourmet-sao-carlos",
    data: "16 de outubro de 2026",
    foto: "assets/img/blog/varanda-gourmet-uso-diario.webp",
    fotoMini: "assets/img/blog/varanda-gourmet-uso-diario-mini.webp",
    alt: "Varanda gourmet do Edifício Trentino, com bancada escura, pia com torneira, armários e fechamento em vidro com vista para a cidade",
    titulo: "Varanda gourmet em São Carlos: como ela funciona no dia a dia",
    resumo: "O que é uma varanda gourmet, como ela é usada na rotina e o que observar na planta antes de comprar um apartamento em São Carlos.",
    seo: {
      kw: "varanda gourmet em São Carlos",
      meta: "Varanda gourmet em São Carlos: o que é, como usar no dia a dia e o que conferir na planta e na visita antes de comprar um apartamento.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 16 de outubro de 2026"
    },
    resumoRapido: "A varanda gourmet é uma varanda com bancada, pia e espaço para preparar e servir refeições. Ela amplia a área de convivência, mas só funciona bem se tiver largura suficiente, boa ventilação e ponto de água e energia. Vale conferir esses itens na planta e na visita.",
    intro: "A varanda gourmet aparece cada vez mais em anúncios de apartamento. Mas o que a diferencia de uma varanda comum, e ela serve mesmo no uso diário? Este texto explica o conceito e lista o que verificar antes de decidir.",
    secoes: [
      {
        titulo: "O que é uma varanda gourmet",
        paragrafos: [
          "É uma varanda preparada para receber e preparar refeições. Em geral, tem bancada, pia e armários, além de pontos de energia para eletrodomésticos.",
          "Ela costuma ficar ligada à sala ou à cozinha, o que facilita circular entre os ambientes quando há visitas."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Como ela entra na rotina",
        paragrafos: [
          "No dia a dia, a varanda gourmet pode servir de extensão da sala. Muita gente a usa para o café da manhã, para almoços de fim de semana ou para receber amigos."
        ],
        bullets: [
          "Refeições rápidas, longe da mesa principal.",
          "Encontros com amigos e familiares, com a cozinha por perto.",
          "Um canto para trabalhar ou ler com luz natural."
        ],
        callout: null
      },
      {
        titulo: "O que conferir na planta e na visita",
        paragrafos: [
          "Nem toda varanda com bancada é confortável. Algumas medidas e detalhes fazem diferença no uso."
        ],
        bullets: [
          "Largura: dá para circular e ainda sentar à mesa ou à bancada?",
          "Fechamento: a varanda é aberta, com vidro ou com esquadria? Isso muda o conforto com chuva e vento.",
          "Pontos de água, esgoto e energia: onde ficam e quantos são.",
          "Ventilação: para onde sai o ar de uma churrasqueira ou de um cooktop, se houver.",
          "Insolação: em que horário o sol bate e como a varanda fica à tarde."
        ],
        callout: { tipo: "alerta", texto: "Antes de instalar churrasqueira ou aparelho a gás, consulte a convenção e o regimento do condomínio e a construtora. Nem todo prédio permite." }
      },
      {
        titulo: "Manutenção e regras do condomínio",
        paragrafos: [
          "A varanda é parte da fachada. Por isso, mudanças como fechar com vidro, trocar o piso ou instalar toldos costumam seguir as regras do condomínio.",
          "A bancada e a pia pedem a limpeza de qualquer cozinha. Vale ver o material usado e se a esquadria é fácil de limpar."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O exemplo do Edifício Trentino",
        paragrafos: [
          "Segundo os dados da Marins Engenharia, os apartamentos do Edifício Trentino, na Rua Padre Teixeira, 1456, têm 64,52 m², dois dormitórios, sendo uma suíte, sala de dois ambientes, cozinha, área de serviço e varanda gourmet.",
          "A foto que abre este texto mostra a varanda gourmet do Trentino, com bancada, pia, armários e fechamento em vidro. Para ver o espaço de perto e tirar as dúvidas sobre o uso, o caminho é a visita ao prédio."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Entre os edifícios da Marins, o Trentino é o que tem apartamentos à venda atualmente." }
      }
    ],
    tabela: {
      titulo: "Varanda gourmet e varanda comum",
      colunas: ["Ponto", "Varanda gourmet", "Varanda comum"],
      linhas: [
        ["Estrutura", "Bancada, pia e armários", "Espaço livre, sem bancada"],
        ["Uso", "Preparar e servir refeições, receber visitas", "Descanso, vista e área de respiro"],
        ["Instalações", "Pontos de água e energia", "Normalmente só energia para iluminação"],
        ["Limpeza", "Exige a rotina de uma cozinha", "Limpeza mais simples"]
      ],
      destaque: null
    },
    faq: [
      { p: "Varanda gourmet substitui a cozinha?",
        r: "Não. Ela complementa a cozinha e a sala, servindo de apoio para refeições e encontros." },
      { p: "Posso instalar churrasqueira na varanda?",
        r: "Depende da planta, da ventilação e das regras do condomínio. Consulte a convenção e a construtora antes de qualquer instalação." },
      { p: "A varanda gourmet aumenta o condomínio?",
        r: "Não diretamente. O condomínio é rateado entre as unidades e depende das despesas do prédio." },
      { p: "Varanda fechada com vidro ainda é varanda?",
        r: "Sim. O fechamento em vidro protege de chuva e vento, e a esquadria deve ser feita conforme as regras do prédio." },
      { p: "Posso conhecer a varanda gourmet do Trentino?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça a varanda gourmet do Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para agendar uma visita aos apartamentos disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "suite-ou-dormitorio-simples-revenda-sao-carlos",
    data: "14 de outubro de 2026",
    foto: "assets/img/blog/suite-ou-dormitorio-revenda.webp",
    fotoMini: "assets/img/blog/suite-ou-dormitorio-revenda-mini.webp",
    alt: "Suíte do Edifício Trentino, da Marins Engenharia, com piso claro, janela e acesso ao banheiro",
    titulo: "Suíte ou dormitório simples: o que pesa na revenda",
    resumo: "Como comparar apartamentos com suíte e com dormitórios simples em São Carlos, pensando no uso de hoje e na hora de vender.",
    seo: {
      kw: "apartamento com suíte em São Carlos",
      meta: "Apartamento com suíte em São Carlos: quando a suíte compensa, quando o dormitório simples basta e o que avaliar pensando na revenda.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 14 de outubro de 2026"
    },
    resumoRapido: "A suíte dá privacidade e conforto, mas ocupa área que poderia ir para outros ambientes. O dormitório simples libera espaço, porém depende de um banheiro social bem posicionado. Na hora de revender, o que pesa é o perfil de quem procura o apartamento. Nenhuma das duas escolhas garante venda rápida ou valorização.",
    intro: "Ao comparar plantas, muita gente se pergunta se vale pagar por uma suíte ou se dormitórios simples resolvem. A resposta depende de quem vai morar e de quem poderá comprar o apartamento depois. Este texto organiza os pontos para decidir com calma.",
    secoes: [
      {
        titulo: "O que muda entre uma suíte e um dormitório simples",
        paragrafos: [
          "A suíte é o dormitório com banheiro próprio, acessado de dentro do quarto. O dormitório simples depende de um banheiro social, usado por todos os moradores e pelas visitas.",
          "Em apartamentos compactos, o banheiro da suíte consome parte da área total. Por isso, o espaço de sala, cozinha ou do próprio quarto pode ficar menor do que seria sem ele."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Quando a suíte faz diferença no dia a dia",
        paragrafos: [
          "A suíte costuma agradar a quem mora sozinho ou em casal, porque o banheiro é de uso exclusivo. Também ajuda quando há hóspedes frequentes, já que o quarto de visita ganha privacidade."
        ],
        bullets: [
          "Rotinas diferentes entre moradores, como horários de trabalho e de descanso.",
          "Quem recebe familiares ou amigos e quer separar o espaço de quem visita.",
          "Quem prefere menos movimento no banheiro social."
        ],
        callout: null
      },
      {
        titulo: "Quando o dormitório simples basta",
        paragrafos: [
          "Em famílias com crianças, dois ou mais dormitórios podem ser mais úteis do que uma suíte única. Um banheiro social bem dimensionado atende bem, e a área poupada pode melhorar o conforto da sala e da cozinha.",
          "Vale olhar a posição do banheiro social na planta. Se a porta abre direto para a sala, o incômodo no dia a dia é maior."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que pensar sobre a revenda",
        paragrafos: [
          "Quem compra um apartamento daqui a alguns anos tem um perfil próprio: pode ser um morador sozinho, um casal, uma família ou alguém que quer alugar. Cada perfil valoriza uma configuração diferente.",
          "Por isso, não existe resposta única. Apartamentos com suíte e apartamentos com dormitórios simples atendem públicos distintos, e nenhum deles garante prazo de venda ou valorização. Escolher a planta que funciona bem para quem vai morar já ajuda, porque um apartamento bem resolvido tende a ser mais fácil de explicar ao próximo comprador."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Evite decidir só pela ideia de que uma configuração vende mais. O que conta é a planta ser coerente com o tamanho do apartamento." }
      },
      {
        titulo: "Exemplos nos edifícios da Marins",
        paragrafos: [
          "Segundo os dados da Marins Engenharia, o Edifício Trentino, na Rua Padre Teixeira, 1456, tem apartamentos de 64,52 m² com dois dormitórios, sendo uma suíte, e banheiros com box. Os edifícios Ferretto, Trivoli e Trento têm apartamentos de uma suíte, e o Ana Terra tem apartamentos de um dormitório com banheiro com box.",
          "Esses exemplos mostram que a mesma construtora trabalha plantas diferentes, cada uma pensada para um tipo de morador."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Entre os edifícios citados, apenas o Trentino ainda tem apartamentos à venda. Os demais já foram vendidos." }
      }
    ],
    tabela: {
      titulo: "Suíte e dormitório simples lado a lado",
      colunas: ["Ponto", "Suíte", "Dormitório simples"],
      linhas: [
        ["Banheiro", "Próprio, dentro do quarto", "Social, compartilhado"],
        ["Privacidade", "Maior para quem usa a suíte", "Depende da posição do banheiro social"],
        ["Espaço da planta", "Parte da área vai para o banheiro da suíte", "Área liberada para outros ambientes"],
        ["Perfil que costuma procurar", "Quem mora sozinho, casal, quem recebe visitas", "Famílias e quem precisa de mais quartos"]
      ],
      destaque: null
    },
    faq: [
      { p: "Apartamento com suíte vende mais rápido?",
        r: "Não há garantia. O prazo de venda depende de preço, localização, conservação e do perfil de quem procura. A suíte atrai alguns compradores e não faz diferença para outros." },
      { p: "Vale abrir mão da suíte para ter um quarto a mais?",
        r: "Depende de quem vai morar. Para uma família, mais dormitórios podem ser mais úteis. Para quem mora sozinho ou em casal, a suíte costuma ser mais valorizada no dia a dia." },
      { p: "A suíte aumenta o custo do condomínio?",
        r: "Não diretamente. O condomínio é rateado entre as unidades e não varia com a quantidade de banheiros do apartamento." },
      { p: "Como saber se a planta é bem resolvida?",
        r: "Observe onde ficam as portas, o espaço para cama e armário e a posição do banheiro. Visitar o apartamento ou a unidade decorada ajuda a perceber o que a planta não mostra." },
      { p: "Posso conhecer os apartamentos do Trentino?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça as plantas do Trentino",
      texto: "Fale com o time de vendas da Marins Engenharia para ver a suíte e os dormitórios dos apartamentos disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "como-ler-planta-area-util-area-total-sao-carlos",
    data: "12 de outubro de 2026",
    foto: "assets/img/blog/planta-area-util-area-total.webp",
    fotoMini: "assets/img/blog/planta-area-util-area-total-mini.webp",
    alt: "Fachada do Edifício Ferretto, da Marins Engenharia, em São Carlos, com céu azul ao fundo",
    titulo: "Como ler a planta: área útil e área total em São Carlos",
    resumo: "O que significam área útil, área privativa e área total na planta, e como conferir a metragem do apartamento antes de comprar.",
    seo: {
      kw: "área útil e área total do apartamento em São Carlos",
      meta: "Área útil e área total do apartamento em São Carlos: o que cada medida inclui, como ler a planta e o que conferir antes de fechar a compra.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 12 de outubro de 2026"
    },
    resumoRapido: "A área útil é a que você ocupa dentro do apartamento, medida pelo interior das paredes. A área privativa inclui também as paredes. A área total soma a privativa com a parte proporcional das áreas comuns. Ao comparar apartamentos, compare sempre a mesma medida e peça a planta ao vendedor.",
    intro: "Dois apartamentos com a mesma metragem anunciada podem ter espaços internos bem diferentes. A diferença costuma estar em qual medida foi usada no anúncio. Este texto explica o que cada termo da planta significa e como comparar com segurança.",
    secoes: [
      {
        titulo: "As três medidas que aparecem na planta",
        paragrafos: [
          "A área útil é o espaço livre dentro do apartamento, medido de parede a parede pelo lado de dentro. É a que mais se aproxima do que você vai mobiliar.",
          "A área privativa leva em conta as paredes do próprio apartamento, inclusive as que dividem com os vizinhos. Por isso é maior que a útil.",
          "A área total acrescenta a fração das áreas de uso comum, como hall, escadas e garagem. Ela serve para efeitos de documentação e não indica o espaço interno disponível."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Compare sempre a mesma medida entre apartamentos. Comparar a área total de um com a útil de outro leva a conclusões erradas." }
      },
      {
        titulo: "Como ler a planta cômodo por cômodo",
        paragrafos: [
          "A planta mostra a posição das paredes, portas, janelas e, em geral, a medida de cada ambiente. Antes de olhar a metragem, observe como o espaço é distribuído."
        ],
        bullets: [
          "Posição das portas e janelas e o espaço livre para circulação.",
          "Paredes onde cabem os móveis principais, como cama, sofá e armários.",
          "Largura da cozinha, da área de serviço e da sacada, quando houver.",
          "Localização dos pontos de água e do banheiro em relação aos quartos.",
          "Escala do desenho, para medir com régua se houver dúvida."
        ],
        callout: null
      },
      {
        titulo: "Onde conferir a metragem oficial",
        paragrafos: [
          "A metragem oficial consta na matrícula do imóvel e no projeto aprovado. O texto sobre documentos para comprar apartamento em São Carlos explica como pedir a matrícula atualizada.",
          "Se o número do anúncio for diferente do da matrícula, pergunte qual medida foi usada em cada um. Pedir isso por escrito evita mal-entendidos mais tarde."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Uma comparação com dois edifícios da Marins",
        paragrafos: [
          "Nos dados da Marins Engenharia, o Edifício Ferretto, na Rua Riachuelo, 907, tem apartamento de 38,22 m², com uma suíte, sala, cozinha com balcão americano e área de serviço. O Edifício Turim, na Rua São Joaquim, 1885, tem apartamento de 57,27 m², com dois dormitórios.",
          "A metragem sozinha não diz tudo. O que muda a experiência é como o espaço é dividido, e é isso que a planta mostra."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Os dois edifícios acima já foram vendidos. Servem aqui como exemplo de como a divisão dos ambientes pesa tanto quanto o número de metros quadrados." }
      }
    ],
    tabela: {
      titulo: "Medidas da planta em resumo",
      colunas: ["Medida", "O que inclui", "Para que serve"],
      linhas: [
        ["Área útil", "Espaço interno, medido de parede a parede", "Avaliar o espaço para mobiliar"],
        ["Área privativa", "Área útil mais as paredes do apartamento", "Documentação do imóvel"],
        ["Área total", "Área privativa mais a fração das áreas comuns", "Documentação e rateio"]
      ],
      destaque: null
    },
    faq: [
      { p: "Qual é a diferença entre área útil e área total?",
        r: "A útil é o espaço interno do apartamento. A total soma a área privativa com a parte proporcional das áreas comuns do prédio." },
      { p: "Qual metragem devo usar para comparar apartamentos?",
        r: "Use sempre a mesma medida nos dois. Para saber quanto espaço terá dentro de casa, a área útil é a mais indicada." },
      { p: "Onde encontro a metragem oficial do apartamento?",
        r: "Na matrícula do imóvel e no projeto aprovado. Peça uma matrícula atualizada ao vendedor ou ao Cartório de Registro de Imóveis." },
      { p: "A planta do anúncio e a do apartamento sempre são iguais?",
        r: "Nem sempre. Confira a planta com a do projeto aprovado e visite o imóvel para ver os ambientes como realmente são." },
      { p: "Posso pedir a planta de um apartamento da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre a planta",
      texto: "Fale com o time de vendas da Marins Engenharia para entender as medidas e a divisão dos apartamentos em São Carlos."
    },
    fontes: []
  },

  {
    id: "escritura-registro-cartorio-sao-carlos",
    data: "9 de outubro de 2026",
    foto: "assets/img/blog/escritura-registro-cartorio.webp",
    fotoMini: "assets/img/blog/escritura-registro-cartorio-mini.webp",
    alt: "Entrada do Edifício Ferretto, da Marins Engenharia, com letreiro na fachada, jardineira e caixas de correio",
    titulo: "Escritura e registro em cartório em São Carlos: o passo a passo",
    resumo: "Qual é a diferença entre escritura e registro, o que cada cartório faz e por que o apartamento só passa a ser seu depois do registro na matrícula.",
    seo: {
      kw: "escritura e registro de imóvel em São Carlos",
      meta: "Escritura e registro de imóvel em São Carlos: a diferença entre as duas etapas, o que cada cartório faz e por que o registro transfere a propriedade.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 9 de outubro de 2026"
    },
    resumoRapido: "Escritura e registro são etapas diferentes. A escritura é o documento da compra, lavrado em tabelionato de notas. O registro é feito no Cartório de Registro de Imóveis e é ele que transfere a propriedade, ao ser anotado na matrícula. Sem o registro, o apartamento ainda não é oficialmente do comprador.",
    intro: "Muita gente acredita que, ao assinar a escritura, o apartamento já é seu. Não é bem assim. A compra passa por dois cartórios, cada um com uma função, e só o segundo conclui a transferência. Este texto explica a ordem das etapas e o que conferir em cada uma, sem entrar em valores, que variam conforme o caso.",
    secoes: [
      {
        titulo: "Escritura e registro: duas etapas diferentes",
        paragrafos: [
          "A escritura é o documento em que comprador e vendedor formalizam o negócio. Ela é lavrada por um tabelião, em um tabelionato de notas, que confere os documentos das partes e do imóvel e registra o que foi combinado.",
          "O registro vem depois. O título, que pode ser a escritura ou o contrato de financiamento, é levado ao Cartório de Registro de Imóveis, onde a compra é anotada na matrícula do apartamento. Em regra, é essa anotação que faz o comprador virar o proprietário perante todos."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Assinar a escritura não transfere a propriedade por si só. Enquanto o registro não for feito na matrícula, o nome do vendedor continua constando como dono." }
      },
      {
        titulo: "O caminho até a escritura",
        paragrafos: [
          "Antes de ir ao tabelionato, reúna e confira a documentação. A matrícula atualizada, as certidões do vendedor e a declaração do condomínio estão no texto sobre documentos para comprar apartamento em São Carlos.",
          "O tabelionato informa quais documentos pede em cada caso e quais impostos e taxas devem ser pagos antes da assinatura. Um deles é o ITBI, explicado em outro texto deste blog. Pergunte os valores e prazos diretamente ao cartório, porque eles mudam de caso a caso."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Quando há financiamento",
        paragrafos: [
          "Em compra financiada, o caminho costuma ser diferente. O contrato assinado com o banco cumpre o papel de título para o registro, e o banco orienta o comprador sobre os documentos e as etapas. A avaliação do imóvel pelo banco é uma das fases desse processo.",
          "Mesmo assim, o contrato precisa ser registrado na matrícula. Pergunte ao banco quem cuida do registro e como acompanhar o andamento."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "No financiamento, é comum o imóvel ficar em garantia do banco até o contrato ser quitado. Isso aparece na matrícula e deve constar no contrato que você assina." }
      },
      {
        titulo: "O que conferir antes de assinar",
        paragrafos: [
          "Leia a escritura ou o contrato inteiro antes de assinar. Os pontos abaixo ajudam a não deixar passar nada importante."
        ],
        bullets: [
          "Nome, estado civil e CPF das partes, conforme os documentos originais.",
          "Descrição do apartamento, da vaga de garagem e demais unidades incluídas, igual à da matrícula.",
          "Valor e forma de pagamento descritos como foram combinados.",
          "Informações sobre dívidas e ônus do imóvel, quando houver.",
          "Quem paga cada custo do processo, combinado por escrito."
        ],
        callout: null
      },
      {
        titulo: "Depois do registro",
        paragrafos: [
          "Concluído o registro, peça uma certidão atualizada da matrícula. Nela deve constar o seu nome como proprietário. Guarde essa certidão junto com a escritura ou o contrato, o termo de recebimento e o manual do proprietário.",
          "Esses papéis serão necessários em uma futura venda, em uma reforma que exija comprovação de propriedade ou em qualquer discussão sobre o imóvel."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Escritura e registro lado a lado",
      colunas: ["Etapa", "Onde acontece", "O que faz"],
      linhas: [
        ["Escritura", "Tabelionato de notas", "Formaliza a compra entre comprador e vendedor"],
        ["Contrato com o banco", "Instituição financeira", "Formaliza a compra financiada e serve de título para o registro"],
        ["Registro", "Cartório de Registro de Imóveis", "Anota a compra na matrícula e transfere a propriedade"],
        ["Certidão atualizada da matrícula", "Cartório de Registro de Imóveis", "Comprova que o comprador consta como proprietário"]
      ],
      destaque: null
    },
    faq: [
      { p: "Qual é a diferença entre escritura e registro?",
        r: "A escritura formaliza a compra no tabelionato de notas. O registro é feito no Cartório de Registro de Imóveis e transfere a propriedade ao ser anotado na matrícula." },
      { p: "Depois de assinar a escritura o apartamento já é meu?",
        r: "Ainda não. A propriedade passa ao comprador com o registro na matrícula do imóvel." },
      { p: "Quando compro com financiamento, preciso de escritura?",
        r: "Em geral, o contrato com o banco serve de título para o registro. Confirme com a instituição financeira como o processo funciona no seu caso." },
      { p: "Quanto custa a escritura e o registro?",
        r: "Os custos variam conforme o caso. Consulte o tabelionato e o Cartório de Registro de Imóveis antes de fechar a compra." },
      { p: "Posso tirar dúvidas sobre a documentação de um apartamento da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre a compra",
      texto: "Fale com o time de vendas da Marins Engenharia para entender as etapas da compra de um apartamento em São Carlos."
    },
    fontes: []
  },

  {
    id: "vistoria-entrega-chaves-sao-carlos",
    data: "7 de outubro de 2026",
    foto: "assets/img/blog/vistoria-entrega-chaves.webp",
    fotoMini: "assets/img/blog/vistoria-entrega-chaves-mini.webp",
    alt: "Fachada do Edifício Trivoli, da Marins Engenharia, na Rua São Joaquim, com janelas e portão de garagem",
    titulo: "Vistoria na entrega das chaves em São Carlos: roteiro",
    resumo: "Como fazer a vistoria do apartamento novo antes de assinar o termo de recebimento, o que conferir e como registrar o que estiver fora do combinado.",
    seo: {
      kw: "vistoria na entrega das chaves em São Carlos",
      meta: "Vistoria na entrega das chaves em São Carlos: o que conferir no apartamento novo, como registrar problemas e por que revisar antes do termo de recebimento.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 7 de outubro de 2026"
    },
    resumoRapido: "A vistoria é a conferência do apartamento pronto contra o que foi contratado, feita antes de assinar o termo de recebimento. Leve o contrato e o memorial descritivo, teste cada item, anote tudo por escrito e peça que os problemas constem no documento. Pressa na assinatura é o erro mais comum.",
    intro: "Receber a chave é o fim da espera, mas também o último momento para conferir o apartamento com calma. Depois da assinatura do termo de recebimento, fica mais difícil provar o que já estava fora do combinado. Este roteiro mostra como se organizar para a visita e o que olhar em cada ambiente.",
    secoes: [
      {
        titulo: "O que é a vistoria e quando ela acontece",
        paragrafos: [
          "A vistoria é a visita em que o comprador confere o apartamento pronto e compara o que vê com o contrato e com o memorial descritivo. Ela acontece perto da entrega, em data combinada com a construtora.",
          "O termo de recebimento é o documento que registra que o comprador recebeu a unidade. Por isso, a vistoria vem antes dele. Se algo estiver errado, o ideal é que o problema esteja descrito no termo, e não apenas dito de boca."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que levar para a visita",
        paragrafos: [
          "Uma boa vistoria depende mais de preparo do que de conhecimento técnico. Separe poucos itens e leve todos."
        ],
        bullets: [
          "Contrato de compra e venda e memorial descritivo, para comparar item a item.",
          "Planta da unidade, com as medidas dos ambientes.",
          "Lanterna, trena e um carregador de celular com adaptador para testar tomadas.",
          "Celular para fotografar e filmar cada problema.",
          "Uma pessoa de confiança, ou um profissional de engenharia, se você preferir uma segunda opinião."
        ],
        callout: null
      },
      {
        titulo: "O que conferir em cada ambiente",
        paragrafos: [
          "Vá cômodo por cômodo, sempre na mesma ordem. Abra e feche portas e janelas, ligue e desligue luzes, abra torneiras e dê descarga. Olhe também para o teto e para os cantos, onde aparecem manchas e fissuras.",
          "A tabela abaixo reúne os pontos principais. Ela não substitui o memorial descritivo, que é a referência para o que foi prometido."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Teste a pressão e o escoamento da água em todos os pontos, inclusive no ralo do box e na área de serviço. Problemas hidráulicos são mais fáceis de resolver antes da mudança." }
      },
      {
        titulo: "Como registrar o que estiver fora do combinado",
        paragrafos: [
          "Anote cada problema com o ambiente, a descrição e uma foto. Entregue a lista por escrito e peça que ela seja anexada ao termo de recebimento, com data e assinatura das duas partes.",
          "Peça também um prazo para o reparo. Sem prazo escrito, a correção fica sem data para acontecer."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Evite assinar o termo de recebimento sem a lista de pendências anexada. Se faltar tempo para olhar tudo, peça outra data de vistoria." }
      },
      {
        titulo: "Depois da vistoria: chaves, manual e garantias",
        paragrafos: [
          "Com o termo assinado, peça o manual do proprietário. Ele explica o uso e a manutenção de cada sistema do apartamento e do prédio, e indica a quem recorrer se algo apresentar defeito.",
          "Guarde o termo, a lista de pendências, as fotos e o manual juntos. Esses documentos valem em qualquer conversa futura sobre assistência."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "O que conferir na vistoria",
      colunas: ["Item", "Como testar", "O que anotar"],
      linhas: [
        ["Paredes e teto", "Olhar com lanterna, de perto e de lado", "Manchas, fissuras, falhas de pintura"],
        ["Pisos e revestimentos", "Passar a mão e observar o alinhamento", "Peças soltas, trincadas ou manchadas"],
        ["Portas e janelas", "Abrir, fechar e trancar cada uma", "Folgas, atrito, vidros riscados"],
        ["Tomadas e interruptores", "Testar com carregador e ligar cada luz", "Pontos sem energia ou fora do lugar"],
        ["Torneiras, ralos e descargas", "Abrir, dar descarga e observar o escoamento", "Vazamento, entupimento, pressão baixa"],
        ["Medidas dos ambientes", "Conferir com a trena e a planta", "Diferenças em relação à planta"]
      ],
      destaque: null
    },
    faq: [
      { p: "Posso levar alguém para a vistoria?",
        r: "Sim. Levar uma pessoa de confiança ou um profissional de engenharia ajuda a enxergar problemas que passam despercebidos na empolgação da entrega." },
      { p: "Quanto tempo deve durar a vistoria?",
        r: "O tempo necessário para conferir todos os ambientes sem pressa. Se a visita não for suficiente, peça uma segunda data." },
      { p: "O que fazer se encontrar defeitos?",
        r: "Registre cada um por escrito, com fotos, e peça que a lista seja anexada ao termo de recebimento, junto com um prazo para o reparo." },
      { p: "Quando devo assinar o termo de recebimento?",
        r: "Depois de conferir o apartamento e de ter as pendências registradas por escrito. Assinar sem a lista pode dificultar a cobrança dos reparos." },
      { p: "Posso tirar dúvidas sobre a entrega de um apartamento da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre a entrega",
      texto: "Fale com o time de vendas da Marins Engenharia para entender as etapas da compra e da entrega de um apartamento em São Carlos."
    },
    fontes: []
  },

  {
    id: "itbi-sao-carlos",
    data: "5 de outubro de 2026",
    foto: "assets/img/blog/itbi-imposto-compra.webp",
    fotoMini: "assets/img/blog/itbi-imposto-compra-mini.webp",
    alt: "Entrada e garagem do Edifício Ferretto, da Marins Engenharia, na Rua Riachuelo, vistas da esquina",
    titulo: "ITBI em São Carlos: o que é e quando se paga",
    resumo: "O que é o ITBI, quem paga, em que momento da compra ele é cobrado e por que sem ele o registro do apartamento não sai.",
    seo: {
      kw: "ITBI em São Carlos",
      meta: "ITBI em São Carlos: o que é o imposto, quem paga, em que etapa da compra ele é cobrado e como se relaciona com a escritura e o registro.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 5 de outubro de 2026"
    },
    resumoRapido: "O ITBI é o imposto municipal cobrado quando a propriedade de um imóvel é transferida em uma compra e venda. Quem paga, em regra, é o comprador. Ele é recolhido antes da escritura e do registro, e o comprovante de pagamento é exigido pelo cartório. Por isso, entra no planejamento da compra junto com as demais despesas de documentação.",
    intro: "Quem compra um apartamento paga o preço combinado com o vendedor e mais um conjunto de despesas que ficam de fora da negociação. O ITBI é uma delas. Este texto explica o que é o imposto, em que momento ele aparece e como se preparar, sem citar alíquotas ou valores, que são definidos pelo município e podem mudar.",
    secoes: [
      {
        titulo: "O que é o ITBI",
        paragrafos: [
          "ITBI é a sigla de Imposto sobre a Transmissão de Bens Imóveis. É um tributo do município: quem cobra é a prefeitura da cidade onde o imóvel está. Em um apartamento em São Carlos, portanto, o imposto é recolhido à prefeitura de São Carlos.",
          "O fato que gera o imposto é a transferência da propriedade entre pessoas vivas, por compra e venda, por exemplo. Ele não é um custo do banco nem do cartório, embora o cartório exija a prova de que foi pago."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Quem paga e quando",
        paragrafos: [
          "Em regra, o ITBI é pago pelo comprador. Isso pode ser combinado de outra forma entre as partes, mas o costume é esse, e vale deixar escrito no contrato quem arca com cada despesa.",
          "O pagamento acontece antes da escritura e do registro. Com o imposto quitado, o comprador apresenta o comprovante ao tabelionato e, depois, ao Cartório de Registro de Imóveis. Sem ele, o registro na matrícula não é feito, e a propriedade não é transferida."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Pague o ITBI apenas com a guia emitida pela prefeitura ou por canal oficial indicado por ela. Desconfie de boleto recebido por mensagem de terceiros." }
      },
      {
        titulo: "Em que ordem as despesas aparecem",
        paragrafos: [
          "Na compra de um apartamento, o ITBI faz parte de uma sequência. Conhecer a ordem evita surpresa no caixa."
        ],
        bullets: [
          "Documentos do comprador, do vendedor e do imóvel são conferidos.",
          "A prefeitura emite a guia do ITBI e o comprador paga.",
          "A escritura é lavrada no tabelionato, ou o contrato é assinado com o banco, quando há financiamento.",
          "O título é levado ao Cartório de Registro de Imóveis e registrado na matrícula."
        ],
        callout: null
      },
      {
        titulo: "ITBI e financiamento",
        paragrafos: [
          "Quem financia o imóvel costuma precisar do dinheiro do imposto e das despesas de cartório em recursos próprios, separados do valor financiado. Pergunte ao banco, antes de fechar, quais despesas ele não cobre.",
          "Se o banco tiver regras próprias para o momento do pagamento do imposto, elas constam na lista de documentos que a instituição entrega ao comprador."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Documentos e etapas da compra estão no texto sobre documentos para comprar apartamento em São Carlos." }
      },
      {
        titulo: "Como se preparar",
        paragrafos: [
          "Antes de assinar, pergunte à prefeitura ou ao tabelionato como o imposto é calculado e emitido no caso do seu imóvel. A forma de apurar a base de cálculo é definida pelo município e pode mudar com o tempo, por isso a informação deve ser confirmada na hora da compra.",
          "Reserve esse valor no orçamento junto com escritura, registro e eventual mudança. Quem só descobre o custo no dia da escritura costuma atrasar a transferência."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "ITBI em resumo",
      colunas: ["Ponto", "Como funciona em geral"],
      linhas: [
        ["Quem cobra", "A prefeitura do município onde o imóvel está"],
        ["Quem paga", "Em regra, o comprador, salvo combinação diferente por escrito"],
        ["Quando é pago", "Antes da escritura e do registro"],
        ["Para que serve o comprovante", "O cartório o exige para registrar a transferência"],
        ["Valor e forma de cálculo", "Definidos pelo município; confirme na prefeitura ou no tabelionato"]
      ],
      destaque: null
    },
    faq: [
      { p: "O ITBI é a mesma coisa que o IPTU?",
        r: "Não. O ITBI é cobrado uma vez, na transferência do imóvel. O IPTU é o imposto sobre a propriedade, cobrado todos os anos do dono." },
      { p: "Posso registrar o apartamento sem pagar o ITBI?",
        r: "Não. O Cartório de Registro de Imóveis exige o comprovante do imposto para registrar a transferência na matrícula." },
      { p: "Quem paga o ITBI em um financiamento?",
        r: "Em regra, o comprador, e geralmente com recursos próprios, fora do valor financiado. Confirme com o banco o que a instituição cobre." },
      { p: "O ITBI tem o mesmo valor em todas as cidades?",
        r: "Não. Ele é um imposto municipal, e cada município define suas regras. Por isso a consulta deve ser feita na prefeitura da cidade do imóvel." },
      { p: "Posso tirar dúvidas sobre a compra de um apartamento da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Planeje a compra com antecedência",
      texto: "Fale com o time de vendas da Marins Engenharia para entender as etapas da compra de um apartamento em São Carlos."
    },
    fontes: []
  },

  {
    id: "valor-do-condominio-sao-carlos",
    data: "3 de outubro de 2026",
    foto: "assets/img/blog/valor-condominio.webp",
    fotoMini: "assets/img/blog/valor-condominio-mini.webp",
    alt: "Garagem coberta do Edifício Trentino, da Marins Engenharia, com pilares sinalizados e piso intertravado",
    titulo: "O que compõe o valor do condomínio em São Carlos",
    resumo: "As despesas que entram no rateio mensal, a diferença entre taxa ordinária e extraordinária, para que serve o fundo de reserva e o que pedir antes de comprar.",
    seo: {
      kw: "valor do condomínio em São Carlos",
      meta: "O que compõe o valor do condomínio em São Carlos: as despesas que entram no rateio, a diferença entre taxa ordinária e extraordinária e o que conferir.",
      categoria: "Custos de morar",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 3 de outubro de 2026"
    },
    resumoRapido: "A taxa de condomínio não é um preço cobrado por alguém: é a divisão, entre os moradores, do custo de manter as áreas que pertencem a todos. Entram nessa conta pessoal, água e energia das áreas comuns, manutenção dos equipamentos, conservação, seguro da edificação e a administração. Entender a composição ajuda a comparar prédios antes de comprar e a participar das decisões depois.",
    intro: "Na hora de comparar apartamentos, o valor do condomínio costuma aparecer como um número solto, sem explicação. Ele não é arbitrário: sai de um orçamento aprovado em assembleia e dividido entre as unidades. Este texto mostra o que entra nessa conta, o que muda de um prédio para outro e quais documentos pedir antes de assinar.",
    secoes: [
      {
        titulo: "O condomínio não é uma tarifa, é um rateio",
        paragrafos: [
          "Quem mora em apartamento é dono da sua unidade e, junto com os vizinhos, das áreas comuns: hall, escada, garagem, elevador, telhado, fachada, instalações. Manter tudo isso custa dinheiro, e esse custo é dividido entre os moradores conforme a regra da convenção do condomínio.",
          "Por isso o valor não é definido por uma empresa, e sim por um orçamento discutido e aprovado pelos próprios condôminos em assembleia. A administradora executa esse orçamento e presta contas, mas não decide sozinha quanto será cobrado."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "As despesas que entram na conta todo mês",
        paragrafos: [
          "A composição muda de prédio para prédio, conforme o que existe para manter. Em linhas gerais, estes são os grupos de despesa que costumam aparecer no balancete."
        ],
        bullets: [
          "Pessoal: salários e encargos de porteiro, zelador e equipe de limpeza, quando o prédio tem funcionários próprios.",
          "Consumo das áreas comuns: energia da iluminação, dos elevadores e das bombas, além da água, quando não há medição individual.",
          "Manutenção de equipamentos: elevador, portão, bombas, interfone, sistema de incêndio e, onde houver, câmeras.",
          "Conservação: limpeza, jardinagem, pequenos reparos e material de uso comum.",
          "Seguro da edificação, obrigatório por lei para o condomínio.",
          "Administração: a taxa da empresa que cuida da contabilidade, da folha e da prestação de contas."
        ],
        callout: null
      },
      {
        titulo: "Ordinária e extraordinária: quem paga o quê",
        paragrafos: [
          "A despesa ordinária é a do dia a dia, aquela que se repete todo mês: pessoal, consumo, manutenção de rotina, limpeza. A extraordinária é a que não faz parte da rotina, como a troca de um elevador, a pintura da fachada ou uma obra de reforço na estrutura.",
          "A distinção importa quando o apartamento está alugado. Pela legislação de locação, a despesa ordinária cabe ao inquilino e a extraordinária ao proprietário. Antes de assinar um contrato de aluguel, confira como essa divisão está escrita nele."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Rateio de obra grande não entra na conta mensal e costuma vir em cobrança separada. Pergunte se há algum rateio em andamento antes de fechar a compra." }
      },
      {
        titulo: "Para que serve o fundo de reserva",
        paragrafos: [
          "Boa parte dos condomínios recolhe, junto com a taxa mensal, um percentual destinado ao fundo de reserva. É uma poupança do prédio, criada para cobrir imprevistos e despesas que não cabem no orçamento do mês.",
          "Um fundo bem formado reduz a chance de os moradores serem surpreendidos por uma cobrança extra quando algo quebra. A convenção do condomínio define o percentual e as regras de uso."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Por que o tamanho do prédio muda a conta",
        paragrafos: [
          "Boa parte das despesas é fixa: o elevador custa o mesmo para manter, tenha o prédio dezesseis ou cem apartamentos. Quando há menos unidades, cada uma arca com uma fatia maior desse custo fixo. Quando há mais, o mesmo custo se dilui.",
          "A área comum pesa na mesma direção. Prédio com muita estrutura de lazer tem mais o que limpar, iluminar e consertar, e isso aparece na taxa todo mês. Os edifícios da Marins Engenharia em São Carlos têm entre dezesseis e trinta e dois apartamentos, com áreas comuns enxutas: hall, garagem coberta e circulação."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que pedir antes de comprar",
        paragrafos: [
          "O valor atual da taxa diz pouco sozinho. O que explica esse valor, e indica se ele tende a subir, está nos documentos do condomínio. Peça-os ao vendedor ou à administradora."
        ],
        bullets: [
          "A convenção do condomínio e o regimento interno.",
          "Os últimos balancetes, para ver em que o dinheiro está sendo gasto.",
          "A previsão orçamentária do ano em curso.",
          "As atas das últimas assembleias, onde aparecem obras aprovadas e discussões em aberto.",
          "A declaração de que a unidade não tem taxas em atraso."
        ],
        callout: { tipo: "info", texto: "Débito de condomínio acompanha o imóvel, não o antigo dono. Confirme a quitação antes de assinar." }
      }
    ],
    tabela: {
      titulo: "Para onde vai o valor do condomínio",
      colunas: ["Grupo de despesa", "O que cobre", "Tipo"],
      linhas: [
        ["Pessoal", "Portaria, zeladoria e limpeza, com encargos", "Ordinária"],
        ["Consumo das áreas comuns", "Energia, água e gás das partes de uso coletivo", "Ordinária"],
        ["Manutenção de equipamentos", "Elevador, bombas, portão, interfone, incêndio", "Ordinária"],
        ["Seguro da edificação", "Cobertura obrigatória do prédio", "Ordinária"],
        ["Administração", "Contabilidade, folha e prestação de contas", "Ordinária"],
        ["Fundo de reserva", "Poupança do prédio para imprevistos", "Conforme a convenção"],
        ["Obras e reformas de vulto", "Pintura de fachada, troca de elevador, reforço estrutural", "Extraordinária"]
      ],
      destaque: null
    },
    faq: [
      { p: "Quem define o valor do condomínio?",
        r: "Os próprios moradores, em assembleia, ao aprovar a previsão orçamentária. A administradora executa e presta contas, mas não decide o valor sozinha." },
      { p: "O valor é igual para todos os apartamentos?",
        r: "Depende da convenção do condomínio. Em muitos prédios o rateio segue a fração ideal de cada unidade, e não uma divisão em partes iguais. Confira na convenção." },
      { p: "Condomínio mais barato é sempre melhor?",
        r: "Não necessariamente. Taxa muito baixa pode significar manutenção adiada, que volta depois como rateio extra. Vale olhar os balancetes junto com o valor." },
      { p: "Quem paga o condomínio no apartamento alugado?",
        r: "Pela legislação de locação, as despesas ordinárias cabem ao inquilino e as extraordinárias ao proprietário. Confirme como isso está escrito no contrato." },
      { p: "Posso tirar dúvidas sobre um edifício da Marins?",
        r: "O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Conheça os edifícios da Marins",
      texto: "Fale com o time de vendas da Marins Engenharia para conhecer os apartamentos disponíveis em São Carlos."
    },
    fontes: []
  },

  {
    id: "avaliacao-imovel-financiamento-sao-carlos",
    data: "1 de outubro de 2026",
    foto: "assets/img/blog/avaliacao-imovel-financiamento.webp",
    fotoMini: "assets/img/blog/avaliacao-imovel-financiamento-mini.webp",
    alt: "Fachada do Edifício Ferretto, da Marins Engenharia, vista da esquina com céu azul",
    titulo: "Avaliação do imóvel no financiamento em São Carlos",
    resumo: "O que o banco avalia antes de liberar o crédito, quem faz a vistoria, como o laudo se relaciona com o preço e o que fazer se o valor sair menor.",
    seo: {
      kw: "avaliação do imóvel no financiamento em São Carlos",
      meta: "Avaliação do imóvel no financiamento em São Carlos: o que o banco confere, quem faz a vistoria e o que fazer se o laudo vier abaixo do preço.",
      categoria: "Financiamento",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 1 de outubro de 2026"
    },
    resumoRapido: "Quando você financia um apartamento, o banco manda um profissional avaliar o imóvel antes de liberar o crédito. A avaliação confere a documentação, o estado do prédio e o valor de mercado. O valor do laudo, e não o preço combinado na venda, costuma ser a base para calcular quanto o banco financia. Por isso vale entender o processo antes de fechar negócio.",
    intro: "Muita gente descobre a avaliação do imóvel só no meio do financiamento, quando o banco devolve um valor diferente do esperado. Este guia explica, sem entrar em números que mudam de banco para banco, o que é essa etapa, o que é conferido e como se preparar.",
    secoes: [
      {
        titulo: "Para que o banco avalia o imóvel",
        paragrafos: [
          "No financiamento imobiliário, o próprio imóvel fica como garantia da dívida. Por isso o banco precisa saber quanto ele vale e se está em condições regulares. A avaliação protege o banco, mas também ajuda o comprador a não pagar mais do que o imóvel vale.",
          "A avaliação é uma etapa à parte da análise de crédito. A análise de crédito olha para a sua renda e o seu histórico. A avaliação olha para o apartamento."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que é conferido na vistoria",
        paragrafos: [
          "Em geral, um engenheiro ou arquiteto indicado pela instituição financeira visita o imóvel, compara com a documentação e emite um laudo. Cada banco tem o seu procedimento e a sua lista, por isso peça a relação atualizada ao seu gerente."
        ],
        bullets: [
          "Se a metragem e a descrição do apartamento batem com a matrícula.",
          "O estado de conservação da unidade e das áreas comuns do prédio.",
          "A localização e o padrão da região.",
          "A existência de reformas ou alterações que não constem nos documentos.",
          "Comparação com valores de imóveis semelhantes na vizinhança."
        ],
        callout: null
      },
      {
        titulo: "Valor de venda e valor de avaliação não são a mesma coisa",
        paragrafos: [
          "O preço de venda é o que comprador e vendedor combinam. O valor de avaliação é a opinião técnica do avaliador sobre o imóvel naquele momento. Os dois podem coincidir ou não.",
          "O banco calcula o financiamento a partir do menor entre os dois valores, conforme a regra de cada instituição. Se a avaliação sair abaixo do preço, a diferença precisa vir do comprador, com recursos próprios. Pergunte ao banco, antes de assinar o compromisso de compra, como ele faz esse cálculo."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Não pague sinal alto antes de saber o resultado da avaliação. Se o laudo vier abaixo do preço, o valor que falta sai do seu bolso." }
      },
      {
        titulo: "Como se preparar para a avaliação",
        paragrafos: [
          "Um imóvel com documentos em ordem costuma passar pela avaliação com menos atrito. Se você é o comprador, confira a matrícula atualizada e a regularidade da unidade antes de pedir o financiamento. Se você é o vendedor, deixe o apartamento acessível para a visita e tenha à mão a documentação.",
          "No caso de imóvel na planta, a avaliação segue a lógica do projeto e da obra, e o banco acompanha o andamento. As regras variam, então peça as condições por escrito."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "A lista de documentos da compra está no texto sobre documentos para comprar apartamento em São Carlos." }
      },
      {
        titulo: "Se o valor da avaliação vier menor",
        paragrafos: [
          "Isso acontece e não significa que o negócio acabou. Você tem algumas saídas, e a melhor depende do caso."
        ],
        bullets: [
          "Cobrir a diferença com recursos próprios.",
          "Renegociar o preço com o vendedor com base no laudo.",
          "Pedir ao banco a explicação do cálculo e, se for possível, a revisão.",
          "Desistir do negócio, se o contrato previu essa condição."
        ],
        callout: null
      }
    ],
    tabela: {
      titulo: "Avaliação do imóvel em resumo",
      colunas: ["Etapa", "Quem faz", "O que resulta"],
      linhas: [
        ["Análise de crédito", "Banco", "Aprovação do comprador e limite de crédito"],
        ["Avaliação e vistoria", "Profissional indicado pelo banco", "Laudo com o valor do imóvel"],
        ["Conferência da documentação", "Banco e cartório", "Confirmação de que o imóvel está regular"],
        ["Definição do valor financiado", "Banco", "Quanto será financiado e quanto o comprador paga de entrada"]
      ],
      destaque: null
    },
    faq: [
      { p: "Quem paga a avaliação do imóvel?",
        r: "Em geral o custo é repassado ao comprador, mas depende do banco. Pergunte o valor e a forma de cobrança antes de iniciar o processo." },
      { p: "A avaliação garante que o imóvel é um bom negócio?",
        r: "Não. Ela serve ao banco para conceder o crédito. O comprador deve fazer a própria pesquisa de preço, de documentação e de localização." },
      { p: "Posso escolher o avaliador?",
        r: "Na maioria dos casos o banco indica o profissional ou a empresa que faz o laudo. Confirme com a sua instituição." },
      { p: "A avaliação vale para outro banco?",
        r: "Normalmente não. Cada instituição faz a sua avaliação conforme os critérios próprios." },
      { p: "Posso tirar dúvidas sobre financiamento com a Marins?",
        r: "O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Converse antes de financiar",
      texto: "Fale com o time de vendas da Marins Engenharia para tirar dúvidas sobre a compra de um apartamento em São Carlos."
    },
    fontes: []
  },

  {
    id: "documentos-comprar-apartamento-sao-carlos",
    data: "30 de setembro de 2026",
    foto: "assets/img/blog/documentos-compra-apartamento.webp",
    fotoMini: "assets/img/blog/documentos-compra-apartamento-mini.webp",
    alt: "Fachada do Edifício Ferretto, da Marins Engenharia, na Rua Riachuelo, com céu azul",
    titulo: "Documentos para comprar apartamento em São Carlos",
    resumo: "Quais documentos o comprador e o vendedor precisam apresentar, o que conferir na matrícula e como organizar a papelada antes de assinar.",
    seo: {
      kw: "documentos para comprar apartamento em São Carlos",
      meta: "Documentos para comprar apartamento em São Carlos: o que o comprador e o vendedor apresentam, o que conferir na matrícula e certidões do imóvel.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 30 de setembro de 2026"
    },
    resumoRapido: "Para comprar apartamento em São Carlos, o comprador reúne documentos pessoais e comprovantes de renda, e o vendedor entrega os documentos do imóvel: matrícula atualizada, certidões e declaração de condomínio. O ponto central é a matrícula, que mostra quem é o dono e se há dívida ou restrição sobre a unidade. Confira tudo antes de pagar qualquer sinal.",
    intro: "Comprar apartamento envolve mais papel do que parece. Parte dele é do comprador, parte é do vendedor, e parte é emitida em cartório ou na prefeitura. Este guia organiza cada grupo de documentos e explica para que serve cada um, sem entrar em valores, que mudam de caso a caso.",
    secoes: [
      {
        titulo: "Documentos do comprador",
        paragrafos: [
          "O comprador prova quem é e, quando há financiamento, prova que consegue pagar. Cada instituição financeira tem a própria lista, por isso peça a relação atualizada ao banco antes de começar a reunir os papéis."
        ],
        bullets: [
          "Documento de identidade e CPF.",
          "Certidão de estado civil: nascimento, casamento ou outra, conforme o caso.",
          "Comprovante de residência recente.",
          "Comprovantes de renda, como holerites, extratos ou declaração de imposto de renda.",
          "Documentos do cônjuge ou companheiro, quando a compra envolve o casal."
        ],
        callout: null
      },
      {
        titulo: "Documentos do vendedor",
        paragrafos: [
          "O vendedor também precisa provar quem é e que pode vender. Se o vendedor for pessoa jurídica, como uma construtora ou incorporadora, os documentos da empresa entram no lugar dos pessoais.",
          "Peça cópia de tudo e guarde os originais para o dia da escritura. Documento vencido ou ilegível costuma atrasar o processo mais do que qualquer outro problema."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Documentos do imóvel: a matrícula vem primeiro",
        paragrafos: [
          "A matrícula é o registro do apartamento no Cartório de Registro de Imóveis. Ela mostra o proprietário atual, a descrição da unidade e os ônus que existirem, como hipoteca, penhora ou alienação fiduciária. Peça uma certidão atualizada, emitida há pouco tempo, e não uma cópia antiga.",
          "Além da matrícula, o vendedor costuma apresentar a certidão de quitação de tributos do imóvel e a declaração do condomínio informando que não há taxas em atraso. Dívida de condomínio acompanha a unidade, por isso essa declaração protege o comprador."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Se o nome na matrícula não é o de quem está vendendo, ou se a matrícula mostra restrição que ninguém explicou, pare a negociação até esclarecer por escrito." }
      },
      {
        titulo: "Certidões sobre as pessoas envolvidas",
        paragrafos: [
          "Além dos documentos do imóvel, é prática comum pedir certidões sobre o vendedor, para saber se existem ações judiciais ou dívidas que possam alcançar o bem vendido. Um profissional de confiança, como um advogado ou o próprio cartório, indica quais certidões fazem sentido em cada caso.",
          "Esse cuidado vale para compra entre particulares. Em compra direto com a construtora, a documentação do empreendimento já costuma estar organizada, e o comprador pode pedi-la por escrito."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Compra na planta tem uma lista própria de documentos, como o memorial de incorporação e o memorial descritivo. Ela está no texto sobre apartamento na planta em São Carlos." }
      },
      {
        titulo: "Da papelada à escritura e ao registro",
        paragrafos: [
          "Com os documentos conferidos, a compra segue para a escritura, feita em tabelionato de notas, ou para o contrato com o banco, quando há financiamento. Depois, o comprador leva o título ao Cartório de Registro de Imóveis. Só com o registro na matrícula o apartamento passa a ser oficialmente seu.",
          "Pergunte ao tabelionato e ao cartório quais custos e prazos se aplicam ao seu caso. Eles variam e devem ser confirmados no momento da compra."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "Resumo dos documentos e para que servem",
      colunas: ["Documento", "Quem apresenta", "Para que serve"],
      linhas: [
        ["Identidade, CPF e estado civil", "Comprador e vendedor", "Identificar as partes e definir quem precisa assinar"],
        ["Comprovantes de renda", "Comprador", "Análise de crédito quando há financiamento"],
        ["Certidão de matrícula atualizada", "Vendedor", "Confirmar o proprietário e conferir ônus sobre o imóvel"],
        ["Quitação de tributos do imóvel", "Vendedor", "Mostrar que não há tributo do imóvel em aberto"],
        ["Declaração de condomínio", "Vendedor", "Confirmar que não há taxa em atraso"],
        ["Escritura e registro", "Tabelionato e Cartório de Registro de Imóveis", "Formalizar a compra e transferir a propriedade"]
      ],
      destaque: null
    },
    faq: [
      { p: "Qual é o documento mais importante na compra de um apartamento?",
        r: "A certidão de matrícula atualizada. Ela mostra o proprietário e os ônus sobre a unidade, e por isso deve ser conferida antes de qualquer pagamento." },
      { p: "Preciso de advogado para comprar apartamento?",
        r: "A lei não exige em todos os casos, mas ter um profissional para revisar documentos e contrato reduz o risco, principalmente em compra entre particulares." },
      { p: "O que acontece se o vendedor tem dívida de condomínio?",
        r: "A dívida de condomínio está ligada à unidade. Por isso, peça a declaração do condomínio antes de fechar e combine por escrito quem paga o que estiver em aberto." },
      { p: "Quando o apartamento passa a ser meu?",
        r: "Quando a escritura ou o contrato é registrado na matrícula, no Cartório de Registro de Imóveis. A assinatura sozinha não transfere a propriedade." },
      { p: "Posso tirar dúvidas sobre a documentação de um empreendimento da Marins?",
        r: "Sim. O time de vendas da Marins Engenharia, em São Carlos, responde pelo WhatsApp (16) 99766-7976 ou pelo e-mail vendas@marinsengenharia.com.br." }
    ],
    cta: {
      titulo: "Tire dúvidas sobre a documentação",
      texto: "Fale com o time de vendas da Marins Engenharia para saber como organizar os documentos da compra."
    },
    fontes: [
      "Base de dados interna da Marins Engenharia"
    ]
  },

  {
    id: "investir-imoveis-sao-carlos",
    data: "30 de setembro de 2026",
    foto: "assets/img/blog/investidor-capa.jpg",
    fotoMini: "assets/img/blog/investidor-capa-mini.jpg",
    alt: "Vista aérea do Edifício Trentino e do entorno, no centro de São Carlos",
    titulo: "Investir em imóveis em São Carlos: rentabilidade e liquidez",
    resumo: "Como calcular o retorno de verdade, quais custos entram na conta e que tipo de apartamento atende cada perfil de inquilino.",
    seo: {
      kw: "investir em imóveis em São Carlos",
      meta: "Investir em imóveis em São Carlos: como calcular rentabilidade líquida, custos que entram na conta, perfis de inquilino e liquidez na revenda.",
      categoria: "Investimento",
      leitura: "5 min de leitura",
      atualizado: "Atualizado em 30 de setembro de 2026"
    },
    resumoRapido: "Investir em imóveis em São Carlos costuma render por dois caminhos: aluguel mensal e valorização na revenda. O que define o resultado é a conta líquida, feita depois de ITBI, registro, condomínio nos meses vagos, manutenção, administração, imposto de renda e vacância. Apartamentos de dois dormitórios em região central atendem o público mais amplo, que é o que reduz vacância. O Edifício Trentino, da Marins Engenharia, tem unidades de 64,52 m² com dois dormitórios, sendo uma suíte, na Rua Padre Teixeira, 1456, no Centro.",
    intro: "A parte fácil de investir em imóvel é a compra. A difícil é manter a unidade alugada, com inquilino bom, sem surpresa de custo. Este texto organiza a conta que o investidor precisa fazer antes de assinar, os três formatos de investimento que existem na cidade e o tipo de apartamento que sustenta cada um deles.",
    secoes: [
      {
        titulo: "Por que São Carlos aparece na conta do investidor",
        paragrafos: [
          "São Carlos é uma cidade de porte médio com duas universidades públicas, USP e UFSCar, instituições privadas e um polo de tecnologia. Isso cria demanda por moradia que não depende de um único empregador nem de uma única temporada do ano.",
          "Para o investidor, o efeito prático é a diversidade de inquilino: estudante de pós-graduação, professor, profissional que vem por contrato de trabalho, casal jovem e família. Cidade com público variado sofre menos quando um desses grupos encolhe."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Demanda diversa vale mais que demanda alta. O que protege o investidor não é a fila de interessados hoje, é a existência de vários tipos de inquilino ao longo dos anos." }
      },
      {
        titulo: "Os três formatos de investimento e o que cada um exige",
        paragrafos: [
          "Não existe formato melhor em abstrato. Existe o que combina com o capital disponível, com o tempo que você pretende dedicar e com o risco que aceita correr."
        ],
        bullets: [
          "Locação residencial por contrato longo: renda previsível, menos trabalho e contrato regido pela Lei 8.245/1991. Exige reserva para vacância e manutenção.",
          "Locação por temporada: diária mais alta e flexibilidade de uso, com custo de enxoval, limpeza, anúncio e gestão. Depende de localização e de avaliação boa nas plataformas.",
          "Compra na planta para revenda: entrada menor e pagamento diluído na obra, com ganho concentrado na entrega. Exige folga financeira para o saldo final e tolerância ao prazo de obra."
        ],
        callout: null
      },
      {
        titulo: "Como calcular a rentabilidade de verdade",
        paragrafos: [
          "A conta que aparece nos anúncios costuma ser a rentabilidade bruta: aluguel mensal multiplicado por doze e dividido pelo valor do imóvel. Ela serve para comparar oportunidades, não para decidir.",
          "A conta que importa é a líquida, feita depois de descontar os custos fixos e os eventuais. Um exemplo ilustrativo: um apartamento de 400 mil reais alugado por 2 mil reais rende 6% ao ano na conta bruta. Depois de condomínio em meses vagos, IPTU, manutenção, taxa de administração e imposto de renda, o número fica abaixo disso. Faça essa conta com os valores reais do imóvel que você está avaliando antes de fechar."
        ],
        bullets: [],
        callout: { tipo: "alerta", texto: "Rentabilidade bruta não paga conta. Só a líquida, com vacância e imposto incluídos, mostra o que sobra por mês no bolso do proprietário." }
      },
      {
        titulo: "Os custos que precisam estar na planilha",
        paragrafos: [
          "A tabela abaixo reúne o que costuma entrar na conta de um imóvel para locação, com o momento em que cada item incide. Alguns são únicos, na compra; outros acompanham o investimento pela vida inteira."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "O que reduz vacância no dia a dia",
        paragrafos: [
          "Vacância é o custo mais silencioso do investimento: cada mês vago apaga a margem de vários meses alugados. O que encurta o tempo entre inquilinos é a combinação de localização central, planta funcional e apartamento pronto para morar.",
          "Armários planejados, cozinha equipada, ponto de ar-condicionado e medição individual de água e energia aparecem na primeira visita e pesam na decisão de quem aluga. Prédio novo também reduz manutenção nos primeiros anos, o que protege o resultado."
        ],
        bullets: [],
        figura: {
          src: "assets/img/blog/trentino-sala.jpg",
          alt: "Sala de dois ambientes do apartamento do Edifício Trentino, com painel de madeira e cozinha ao fundo",
          legenda: "Apartamento pronto para morar encurta o tempo entre um inquilino e outro."
        },
        callout: null
      },
      {
        titulo: "Que perfil de inquilino cada apartamento atende",
        paragrafos: [
          "Studios e unidades de um dormitório atendem estudante e profissional sozinho, com diária ou aluguel menor e troca mais frequente. Apartamentos de dois dormitórios com suíte alcançam casal, família pequena e profissional que divide, que é o público que costuma ficar mais tempo no mesmo endereço.",
          "O segundo dormitório também amplia a saída: serve como quarto de filho, de visita ou escritório. Na revenda, esse mesmo apartamento disputa com um número maior de compradores."
        ],
        bullets: [],
        figura: {
          src: "assets/img/blog/trentino-quarto.jpg",
          alt: "Dormitório social do apartamento do Trentino, com duas camas de solteiro e armário planejado",
          legenda: "Dormitório social com armário planejado: atende filho, visita ou home office.",
          retrato: true
        },
        callout: null
      },
      {
        titulo: "O caso do Edifício Trentino",
        paragrafos: [
          "O Trentino fica na Rua Padre Teixeira, 1456, no Centro de São Carlos. São 24 apartamentos em uma torre, com 64,52 m² de área privativa, dois dormitórios sendo uma suíte, os dois banheiros com box, sala de dois ambientes, cozinha, área de serviço e varanda gourmet.",
          "Para o investidor, três pontos importam nesse endereço: região central, que amplia o público e sustenta a liquidez; planta de dois dormitórios, que atende do casal à família pequena; e prédio pronto para visitar, o que permite avaliar o padrão de acabamento e o condomínio antes de comprar."
        ],
        bullets: [],
        figura: {
          src: "assets/img/blog/trentino-hall.jpg",
          alt: "Hall de entrada do Edifício Trentino, com painel de madeira, espelho e poltronas",
          legenda: "Área comum entregue e em uso: dá para conferir o padrão e o custo de condomínio antes de investir."
        },
        callout: { tipo: "destaque", texto: "Edifício Trentino: Rua Padre Teixeira, 1456, Centro. Apartamentos de 64,52 m², dois dormitórios com uma suíte e varanda gourmet, construídos pela Marins Engenharia." }
      }
    ],
    tabela: {
      titulo: "Custos que entram na conta do investidor",
      colunas: ["Item", "Quando incide", "Observação"],
      linhas: [
        ["ITBI, escritura e registro", "Uma vez, na compra", "Percentuais definidos pelo município e pelo cartório"],
        ["IPTU", "Anual", "Pode ser repassado ao inquilino, se o contrato previr"],
        ["Condomínio", "Mensal", "Fica com o proprietário nos meses em que a unidade está vaga"],
        ["Manutenção entre inquilinos", "Eventual", "Pintura, reparos e limpeza antes de uma nova locação"],
        ["Taxa de administração", "Mensal", "Percentual do aluguel, quando há imobiliária"],
        ["Imposto de renda sobre o aluguel", "Mensal", "Recolhido por carnê-leão, pela tabela progressiva"],
        ["Vacância", "Eventual", "Cada mês vago consome a margem de vários meses alugados"]
      ],
      destaque: null
    },
    faq: [
      { p: "Quanto rende um apartamento alugado em São Carlos?",
        r: "Depende do valor pago pelo imóvel e do aluguel praticado na região. Calcule a rentabilidade bruta dividindo doze aluguéis pelo valor do imóvel e depois desconte condomínio em meses vagos, IPTU, manutenção, administração e imposto de renda para chegar à líquida." },
      { p: "É melhor alugar por contrato longo ou por temporada?",
        r: "Contrato longo dá renda previsível e pouco trabalho. Temporada rende mais por diária, mas exige enxoval, limpeza, gestão e boa localização. A escolha depende do tempo que você pode dedicar ao imóvel." },
      { p: "Comprar na planta vale a pena para investir?",
        r: "Vale quando existe folga financeira para o saldo na entrega e tolerância ao prazo de obra. A vantagem é a entrada menor e o pagamento diluído; o risco é o atraso, que diminui com construtora de histórico conhecido na cidade." },
      { p: "O Edifício Trentino serve para quem quer investir?",
        r: "Sim. Fica no Centro, tem apartamentos de 64,52 m² com dois dormitórios, sendo uma suíte, e está pronto para visitar, o que permite avaliar acabamento e entorno antes da compra. A disponibilidade é consultada pelo WhatsApp de vendas." }
    ],
    cta: {
      titulo: "Fale sobre investimento com a Marins",
      texto: "Consulte as unidades disponíveis e os valores de condomínio antes de fazer a sua conta. Retorno em até um dia útil."
    },
    fontes: [
      "Lei 8.245/1991 (Lei do Inquilinato)",
      "Lei 13.786/2018",
      "Receita Federal do Brasil (tributação de aluguéis, carnê-leão)",
      "Prefeitura Municipal de São Carlos (ITBI e IPTU)",
      "Memorial descritivo do Edifício Trentino",
      "Base de dados interna da Marins Engenharia"
    ]
  },

  {
    id: "melhores-bairros-sao-carlos",
    data: "30 de setembro de 2026",
    foto: "assets/img/blog/bairros-capa.jpg",
    fotoMini: "assets/img/blog/bairros-capa-mini.jpg",
    alt: "Vista do centro de São Carlos a partir do Edifício Trentino, com prédios e casas ao redor",
    titulo: "Melhores bairros de São Carlos: por que o Centro lidera",
    resumo: "Um ranking montado por critérios de rotina, serviços e liquidez, com o Centro em primeiro lugar e o caso do Edifício Trentino.",
    seo: {
      kw: "melhores bairros de São Carlos",
      meta: "Melhores bairros de São Carlos para morar: ranking por deslocamento, serviços e liquidez, com o Centro em primeiro lugar e o caso do Trentino.",
      categoria: "Guia da cidade",
      leitura: "5 min de leitura",
      atualizado: "Atualizado em 30 de setembro de 2026"
    },
    resumoRapido: "Entre os melhores bairros de São Carlos para morar, o Centro fica em primeiro lugar por um motivo objetivo: é a região que concentra comércio, bancos, serviços de saúde, escolas e linhas de ônibus em raio de caminhada, o que reduz deslocamento diário e mantém a liquidez do imóvel na revenda e na locação. O Edifício Trentino, da Marins Engenharia, fica na Rua Padre Teixeira, 1456, no Centro, com apartamentos de 64,52 m², dois dormitórios sendo uma suíte e varanda gourmet.",
    intro: "Lista de melhores bairros costuma ser questão de gosto. Esta não é. A ordem abaixo segue quatro critérios verificáveis: tempo de deslocamento, serviços que cabem em uma caminhada, oferta de transporte público e liquidez do imóvel quando chega a hora de vender ou alugar. Por esses critérios, o Centro de São Carlos fica em primeiro lugar, e o texto explica por quê.",
    secoes: [
      {
        titulo: "Como este ranking foi montado",
        paragrafos: [
          "Nenhum bairro é bom ou ruim em abstrato. O que existe é encaixe entre a região e a rotina de quem mora. Para que a comparação não virasse opinião, a ordem seguiu critérios que qualquer pessoa consegue conferir em uma visita."
        ],
        bullets: [
          "Deslocamento diário: quanto tempo a região custa, por dia, em trajetos de trabalho e escola.",
          "Serviços a pé: o que resolve em quinze minutos de caminhada a partir da portaria.",
          "Transporte público: linhas e frequência no ponto mais próximo.",
          "Infraestrutura consolidada: comércio e prédios já ocupados, sem depender de obras futuras.",
          "Liquidez: facilidade de vender ou alugar o imóvel mais adiante."
        ],
        callout: { tipo: "info", texto: "Se a sua rotina é toda na universidade, o peso dos critérios muda e a ordem também. O ranking é um ponto de partida, não uma sentença." }
      },
      {
        titulo: "1. Centro: a região que resolve mais coisas a pé",
        paragrafos: [
          "O Centro de São Carlos concentra o que os outros bairros distribuem: comércio de rua, bancos, cartórios, farmácias, supermercados, escolas, Santa Casa e as principais linhas de ônibus da cidade. Essa concentração é o que faz a diferença na conta do dia a dia, porque cada serviço resolvido a pé é um deslocamento de carro a menos.",
          "Há um segundo efeito, menos visível na hora da compra. Imóvel em região central tem público maior quando volta ao mercado, seja para venda, seja para locação. Isso reduz o tempo de negociação e dá margem melhor ao proprietário.",
          "O ponto de atenção do Centro é o ruído e o fluxo de veículos durante o dia comercial. A forma de resolver isso é escolher quadra residencial próxima ao centro comercial, em vez da avenida principal. É exatamente a situação da Rua Padre Teixeira."
        ],
        bullets: [],
        callout: { tipo: "destaque", texto: "Centro em primeiro lugar por três razões: menor deslocamento diário, maior oferta de serviços em raio de caminhada e melhor liquidez na revenda e na locação." }
      },
      {
        titulo: "As outras regiões e para quem elas se encaixam",
        paragrafos: [
          "Depois do Centro, a escolha depende do que pesa mais na sua rotina. As quatro regiões abaixo aparecem com frequência na procura de quem compra em São Carlos."
        ],
        bullets: [
          "Vila Nery: bairro residencial tradicional colado ao Centro, com comércio de bairro e ruas mais calmas. Encaixa em quem quer proximidade do centro sem o movimento comercial na porta.",
          "Santa Felícia: região mais próxima da UFSCar, com procura constante por locação e comércio voltado ao público universitário.",
          "Vila Prado: bairro consolidado, com comércio de rua, escolas e acesso rápido ao Centro e à USP São Carlos.",
          "Parque Faber Castell: área planejada e mais afastada, com lotes maiores e perfil residencial. Encaixa em quem prioriza silêncio e aceita depender do carro."
        ],
        callout: null
      },
      {
        titulo: "Onde o Edifício Trentino se encaixa nesse mapa",
        paragrafos: [
          "O Trentino fica na Rua Padre Teixeira, 1456, no Centro. É uma rua residencial dentro da região central, o que resolve o principal ponto de atenção do Centro: o morador fica perto dos serviços sem ficar dentro do movimento comercial.",
          "São 24 apartamentos em uma torre, com 64,52 m² de área privativa, dois dormitórios sendo uma suíte, os dois banheiros com box, sala de dois ambientes, cozinha, área de serviço e varanda gourmet. O prédio está pronto, o que permite visitar o apartamento e o entorno em horários diferentes antes de decidir."
        ],
        bullets: [],
        figura: {
          src: "assets/img/blog/trentino-sala.jpg",
          alt: "Sala de dois ambientes do apartamento do Edifício Trentino, com painel de madeira e cozinha ao fundo",
          legenda: "Sala de dois ambientes integrada à cozinha, em apartamento de 64,52 m² do Trentino."
        },
        callout: null
      },
      {
        titulo: "O que o apartamento entrega por dentro",
        paragrafos: [
          "Localização abre a porta, mas quem mora convive com a planta. No Trentino, a cozinha tem bancada de granito e liga à área de serviço, e a suíte e o dormitório social ficam separados da área social do apartamento.",
          "Na visita, olhe a cozinha e os quartos com a mesma atenção que você daria à rua: posição das tomadas, ponto de ar-condicionado, espaço para armário planejado e incidência de sol no fim da tarde."
        ],
        bullets: [],
        figura: {
          src: "assets/img/blog/trentino-cozinha.jpg",
          alt: "Cozinha do apartamento do Trentino, com bancada de granito, cooktop e armários planejados",
          legenda: "Cozinha com bancada de granito e passagem para a área de serviço."
        },
        callout: null
      },
      {
        titulo: "A conta que a localização faz todo mês",
        paragrafos: [
          "Morar perto do trabalho e dos serviços tem efeito direto em três linhas do orçamento: combustível, manutenção do carro e tempo. A região central é a que mais reduz essas três de uma vez, porque permite resolver parte da rotina a pé ou de ônibus.",
          "Some o efeito na revenda. Entre dois apartamentos iguais, o que fica em região com serviços consolidados costuma ser negociado mais rápido. Localização não é só conforto: é o item da compra que não pode ser reformado depois."
        ],
        bullets: [],
        figura: {
          src: "assets/img/blog/trentino-suite.jpg",
          alt: "Suíte do apartamento do Trentino, com cama de casal e armário planejado",
          legenda: "Suíte do apartamento tipo, com armário planejado e janela para a rua residencial.",
          retrato: true
        },
        callout: null
      }
    ],
    tabela: {
      titulo: "Ranking por critérios de rotina, serviços e liquidez",
      colunas: ["Posição e região", "Ponto forte", "Para quem se encaixa"],
      linhas: [
        ["1. Centro", "Serviços, bancos, saúde e ônibus em raio de caminhada", "Quem quer reduzir deslocamento e garantir liquidez"],
        ["2. Vila Nery", "Rua calma colada à região central", "Quem quer o Centro por perto, sem o movimento comercial"],
        ["3. Santa Felícia", "Proximidade da UFSCar e procura constante por locação", "Investidor e público universitário"],
        ["4. Vila Prado", "Bairro consolidado com acesso rápido ao Centro e à USP", "Famílias que usam carro no dia a dia"],
        ["5. Parque Faber Castell", "Área planejada, silenciosa e mais afastada", "Quem prioriza silêncio e aceita depender do carro"],
        ["Edifício Trentino", "Centro, em quadra residencial da Rua Padre Teixeira", "Quem quer o primeiro lugar da lista sem o barulho da avenida"]
      ],
      destaque: 5
    },
    faq: [
      { p: "Qual o melhor bairro para morar em São Carlos?",
        r: "Pelos critérios de deslocamento, serviços a pé, transporte e liquidez, o Centro fica em primeiro lugar. Para quem estuda ou trabalha na UFSCar, a região de Santa Felícia costuma fazer mais sentido." },
      { p: "Morar no Centro de São Carlos é barulhento?",
        r: "Depende da rua. As avenidas comerciais têm fluxo alto durante o dia, mas as quadras residenciais próximas, como a Rua Padre Teixeira, são silenciosas à noite. Visite o endereço depois das 22h para confirmar." },
      { p: "Qual região de São Carlos é melhor para investir?",
        r: "O Centro, pela liquidez na venda e na locação, e a região próxima à UFSCar, pela procura ligada ao calendário acadêmico. A escolha depende do tipo de inquilino que você quer atender." },
      { p: "O Edifício Trentino fica em qual bairro?",
        r: "No Centro, na Rua Padre Teixeira, 1456. São apartamentos de 64,52 m², com dois dormitórios sendo uma suíte e varanda gourmet, construídos pela Marins Engenharia." }
    ],
    cta: {
      titulo: "Visite o Trentino no Centro",
      texto: "Agende um horário para conhecer o apartamento, a área comum e a rua. O time de vendas responde em até um dia útil."
    },
    fontes: [
      "Plano Diretor do Município de São Carlos",
      "Prefeitura Municipal de São Carlos",
      "Memorial descritivo do Edifício Trentino",
      "Base de dados interna da Marins Engenharia"
    ]
  },

  {
    id: "localizacao-centro-sao-carlos",
    data: "30 de setembro de 2026",
    foto: "assets/img/blog/trentino-fachada.jpg",
    fotoMini: "assets/img/blog/trentino-fachada-mini.jpg",
    alt: "Entrada do Edifício Trentino, na Rua Padre Teixeira, 1456, no centro de São Carlos",
    titulo: "Apartamento no centro de São Carlos: por que a localização pesa",
    resumo: "O que o endereço decide na rotina, no custo mensal e na revenda, e como fica essa conta no Edifício Trentino, na Rua Padre Teixeira.",
    seo: {
      kw: "apartamento no centro de São Carlos",
      meta: "Por que a localização decide a compra de um apartamento no centro de São Carlos: rotina, custo mensal, revenda e o caso do Edifício Trentino.",
      categoria: "Guia da cidade",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 30 de setembro de 2026"
    },
    resumoRapido: "Localização é o único item de um apartamento que não pode ser reformado. Planta, acabamento e até a fachada mudam com obra; o endereço permanece o mesmo e define o tempo gasto no trajeto, o custo mensal com transporte e a facilidade de revender ou alugar. O Edifício Trentino, da Marins Engenharia, fica na Rua Padre Teixeira, 1456, no centro de São Carlos, com apartamentos de 64,52 m², dois dormitórios sendo uma suíte e varanda gourmet.",
    intro: "Duas plantas idênticas, com o mesmo acabamento e o mesmo preço, valem coisas diferentes se estiverem em ruas diferentes. Essa é a parte da compra que nenhuma reforma corrige depois. Este texto reúne o que a localização decide na prática e mostra como esses critérios se aplicam a um endereço concreto no centro de São Carlos.",
    secoes: [
      {
        titulo: "O que a localização decide antes do acabamento",
        paragrafos: [
          "Um apartamento é escolhido pela planta e vivido pelo endereço. O trajeto diário, o horário em que a rua silencia, a distância até a farmácia e a existência de ponto de ônibus na esquina aparecem todos os dias, enquanto o revestimento do banheiro deixa de ser notado na primeira semana.",
          "Há também o custo que não entra na tabela de vendas. Morar longe do trabalho e dos serviços significa mais combustível, mais tempo parado no trânsito e, em muitas famílias, a necessidade de um segundo carro. Esse gasto é mensal e acompanha o imóvel pela vida inteira."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Tudo em um apartamento pode ser reformado, menos o endereço. É o único item da compra que não tem conserto depois da escritura." }
      },
      {
        titulo: "Localização também é liquidez",
        paragrafos: [
          "Quem compra para morar costuma pensar só na rotina, mas todo imóvel um dia volta ao mercado, por venda ou por locação. Endereço central, com comércio, serviços e transporte por perto, tem público maior e tempo de negociação menor. É o que o mercado chama de liquidez.",
          "Regiões com boa infraestrutura urbana instalada também sofrem menos com mudanças de humor do mercado, porque a demanda não depende de um único fator, como a abertura de uma empresa ou a proximidade de um campus."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Como medir uma localização antes de comprar",
        paragrafos: [
          "Localização boa não é a que aparece bem no anúncio, e sim a que resolve a sua rotina. A forma mais simples de testar é caminhar. Saia do prédio e veja o que cabe em quinze minutos a pé em cada direção.",
          "A tabela abaixo organiza os critérios que mais pesam e como verificar cada um sem depender da descrição do anúncio."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Um endereço concreto: Edifício Trentino, Rua Padre Teixeira, 1456",
        paragrafos: [
          "O Edifício Trentino fica na Rua Padre Teixeira, 1456, no centro de São Carlos. São 24 apartamentos em uma torre, com 64,52 m² de área privativa, dois dormitórios sendo uma suíte, os dois banheiros com box, sala de dois ambientes, cozinha, área de serviço e varanda gourmet.",
          "O endereço reúne as três condições que este texto descreveu: região central com comércio e serviços no entorno, proximidade da USP São Carlos e vizinhança já consolidada, sem depender de infraestrutura futura. É uma rua residencial, mas a poucos minutos do centro comercial da cidade."
        ],
        bullets: [],
        figura: {
          src: "assets/img/blog/trentino-aerea.jpg",
          alt: "Vista aérea do Edifício Trentino e do entorno, no centro de São Carlos",
          legenda: "Edifício Trentino visto de cima: torre única, em quadra residencial do centro de São Carlos.",
          retrato: true
        },
        callout: null
      },
      {
        titulo: "O que o prédio entrega além do endereço",
        paragrafos: [
          "A localização abre a porta, mas o que segura o morador é o conjunto. No Trentino, a área comum foi projetada para uso diário, com hall de entrada, portaria e acesso controlado. O prédio foi entregue e está ocupado, o que permite visitar e conversar com quem mora antes de decidir.",
          "Vale repetir o teste de visita em dois horários diferentes: durante o dia, para ver o movimento da rua e do comércio, e à noite, para ouvir o que acontece na quadra depois das dez."
        ],
        bullets: [
          "Confira o trajeto até o trabalho no horário real, em dia útil.",
          "Caminhe quatro quadras em cada direção e anote o que encontrou.",
          "Verifique as linhas de ônibus no ponto mais próximo.",
          "Pergunte ao porteiro qual é o horário de maior movimento na rua."
        ],
        figura: {
          src: "assets/img/blog/trentino-hall.jpg",
          alt: "Hall de entrada do Edifício Trentino, com painel de madeira, espelho e poltronas",
          legenda: "Hall de entrada do Trentino: a primeira área comum que morador e visita usam todos os dias."
        },
        callout: { tipo: "destaque", texto: "Edifício Trentino: Rua Padre Teixeira, 1456, centro de São Carlos. Apartamentos de 64,52 m², dois dormitórios com uma suíte e varanda gourmet." }
      }
    ],
    tabela: {
      titulo: "Critérios de localização e como verificar cada um",
      colunas: ["Critério", "Por que pesa", "Como verificar"],
      linhas: [
        ["Trajeto diário", "É o gasto de tempo que se repete todo dia útil", "Fazer o percurso entre sete e nove da manhã"],
        ["Serviços a pé", "Reduz o uso do carro e o custo mensal", "Caminhar quinze minutos a partir da portaria"],
        ["Transporte público", "Dá autonomia a quem não dirige", "Conferir linhas e frequência no ponto mais próximo"],
        ["Ruído da rua", "Define o sono e o uso da varanda", "Visitar o endereço depois das 22h"],
        ["Vizinhança consolidada", "Evita depender de obras e promessas futuras", "Observar se há comércio e prédios já ocupados na quadra"],
        ["Edifício Trentino", "Centro, quadra residencial, comércio e serviços por perto", "Visita agendada na Rua Padre Teixeira, 1456"]
      ],
      destaque: 5
    },
    faq: [
      { p: "Onde fica o Edifício Trentino em São Carlos?",
        r: "Na Rua Padre Teixeira, 1456, no centro de São Carlos. O prédio tem 24 apartamentos de 64,52 m², com dois dormitórios sendo uma suíte e varanda gourmet, e foi construído pela Marins Engenharia." },
      { p: "Vale a pena comprar apartamento no centro de São Carlos?",
        r: "Vale para quem quer reduzir deslocamento e resolver serviços a pé, e também para quem pensa em revenda ou locação, porque endereço central costuma ter público maior e negociação mais rápida." },
      { p: "Morar no centro significa conviver com barulho?",
        r: "Depende da rua, não da região. Quadras residenciais próximas ao centro costumam ser silenciosas à noite. A forma de confirmar é visitar o endereço depois das 22h, antes de fechar negócio." },
      { p: "Como visitar o Edifício Trentino?",
        r: "A visita é agendada com o time de vendas da Marins Engenharia pelo WhatsApp. O prédio está pronto, o que permite conhecer o apartamento, a área comum e o entorno." }
    ],
    cta: {
      titulo: "Agende uma visita ao Trentino",
      texto: "Conheça o apartamento, a área comum e a rua antes de decidir. O time de vendas responde em até um dia útil."
    },
    fontes: [
      "Plano Diretor do Município de São Carlos",
      "Prefeitura Municipal de São Carlos",
      "ABNT NBR 15575 (desempenho de edificações habitacionais)",
      "Memorial descritivo do Edifício Trentino",
      "Base de dados interna da Marins Engenharia"
    ]
  },

  {
    id: "construtora-sao-carlos",
    data: "30 de setembro de 2026",
    foto: "assets/img/blog/entrada-sao-carlos.jpg",
    fotoMini: "assets/img/blog/entrada-sao-carlos-mini.jpg",
    alt: "Entrada de São Carlos pela rodovia, com o nome da cidade escrito no barranco",
    titulo: "Construtora em São Carlos: como escolher antes de comprar",
    resumo: "Documentos, prazo de obra, garantias e os sinais de alerta que aparecem antes de assinar o contrato.",
    seo: {
      kw: "construtora em São Carlos",
      meta: "Como escolher uma construtora em São Carlos: documentos para exigir, prazo de obra, garantias após a entrega e sinais de alerta no contrato.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 30 de setembro de 2026"
    },
    resumoRapido: "Escolher uma construtora em São Carlos é, na prática, conferir quatro coisas: memorial de incorporação registrado em cartório, responsável técnico com ART no CREA-SP, prazo de entrega escrito em contrato com multa por atraso e assistência técnica depois da chave. A Marins Engenharia incorpora e constrói em São Carlos há 25 anos, com oito edifícios entregues e 172 apartamentos construídos, e responde pelo empreendimento do terreno à entrega.",
    intro: "Quem compra apartamento em São Carlos costuma comparar planta, metragem e preço. O que decide a qualidade da compra, porém, aparece antes disso: quem constrói, o que está registrado em cartório e o que o contrato garante se a obra atrasar. Este guia reúne o que dá para verificar sozinho, sem depender da palavra do vendedor.",
    secoes: [
      {
        titulo: "Construtora e incorporadora não são a mesma coisa",
        paragrafos: [
          "A incorporadora é quem assume o terreno, registra o empreendimento, vende as unidades e responde pelo negócio perante o comprador. A construtora é quem executa a obra. Em muitos lançamentos são empresas diferentes, e o comprador acaba com dois interlocutores quando algo sai do previsto.",
          "Quando a mesma empresa faz as duas partes, existe um único responsável pelo prazo, pelo acabamento e pela assistência. É o caso da Marins Engenharia em São Carlos: compra do terreno, projeto, execução da obra e venda ficam na mesma casa."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Os cinco documentos que você pode exigir",
        paragrafos: [
          "Nenhum desses documentos é sigiloso. Todos podem ser pedidos antes de qualquer sinal ou reserva de unidade."
        ],
        bullets: [
          "Memorial de incorporação registrado no Cartório de Registro de Imóveis, exigido pelo artigo 32 da Lei 4.591/1964 para vender unidades na planta.",
          "Matrícula atualizada do terreno, que mostra proprietário, ônus e eventuais penhoras.",
          "ART ou RRT do responsável técnico, emitida pelo CREA-SP ou pelo CAU.",
          "Alvará de construção expedido pela Prefeitura Municipal de São Carlos.",
          "Habite-se, emitido na conclusão da obra, antes da entrega das chaves."
        ],
        callout: { tipo: "alerta", texto: "Empreendimento sem memorial de incorporação registrado não pode ser comercializado na planta. Se o vendedor não informa o número do registro e a matrícula, pare a negociação." }
      },
      {
        titulo: "Prazo de entrega e a tolerância de 180 dias",
        paragrafos: [
          "A Lei 13.786/2018 permite que o contrato preveja até 180 dias de tolerância sobre a data de entrega, desde que o prazo esteja escrito de forma clara. Passado esse período, o comprador pode exigir a multa prevista em contrato ou desfazer o negócio nas condições previstas em lei.",
          "Na leitura do contrato, procure três informações: a data prevista de conclusão, o tamanho da tolerância e o valor da multa por atraso. Contrato que traz apenas semestre ou ano de entrega, sem dia e mês, deixa o comprador sem parâmetro para cobrar."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Peça a lista de empreendimentos já entregues e compare a data prevista em contrato com a data do habite-se. É a forma mais simples de conferir o histórico de qualquer construtora." }
      },
      {
        titulo: "O que continua garantido depois da chave",
        paragrafos: [
          "O artigo 618 do Código Civil dá cinco anos de garantia por solidez e segurança da construção. A ABNT NBR 15575, norma de desempenho de edificações habitacionais, organiza prazos menores por sistema: impermeabilização, instalações hidráulicas e elétricas, esquadrias, revestimentos e pintura têm prazos próprios.",
          "Esses prazos devem estar no manual do proprietário, entregue junto com a chave. É o manual que define o que é garantia, o que é manutenção do morador e a quem recorrer. Construtora que não entrega manual dificilmente mantém assistência organizada depois."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Uma lista curta para levar na visita",
        paragrafos: [
          "A tabela abaixo resume o que verificar, onde conferir cada item e o sinal de alerta correspondente. Serve para avaliar qualquer construtora em São Carlos, inclusive para comparar propostas concorrentes."
        ],
        bullets: [],
        callout: null
      }
    ],
    tabela: {
      titulo: "O que verificar antes de assinar",
      colunas: ["O que verificar", "Onde conferir", "Sinal de alerta"],
      linhas: [
        ["Memorial de incorporação", "Cartório de Registro de Imóveis", "Vendedor não informa o número do registro"],
        ["Responsável técnico", "ART ou RRT no CREA-SP ou no CAU", "Obra sem responsável identificado"],
        ["Obras anteriores", "Visita aos prédios já entregues", "Nenhum empreendimento concluído na cidade"],
        ["Prazo e multa por atraso", "Cláusula de entrega do contrato", "Prazo sem dia e mês ou sem multa definida"],
        ["Assistência após a entrega", "Manual do proprietário", "Nenhum canal de atendimento depois da chave"],
        ["Como a Marins responde", "Memorial registrado, ART no CREA-SP, manual do proprietário e assistência após a entrega", "—"]
      ],
      destaque: 5
    },
    faq: [
      { p: "Qual a diferença entre construtora e incorporadora em São Carlos?",
        r: "A incorporadora registra o empreendimento e vende as unidades; a construtora executa a obra. Quando a mesma empresa faz as duas funções, como a Marins Engenharia, existe um único responsável pelo prazo e pela assistência." },
      { p: "Como saber se a construtora entrega no prazo?",
        r: "Peça a lista de empreendimentos concluídos, compare a data prevista em contrato com a data do habite-se e visite os prédios entregues. Em São Carlos, os edifícios da Marins podem ser visitados na Rua Padre Teixeira, na Rua São Joaquim e na Rua José Bonifácio." },
      { p: "Posso acompanhar a obra antes da entrega?",
        r: "Sim. A visita é combinada com a empresa por questão de segurança, e o time de vendas informa em que etapa a obra está." },
      { p: "A Marins Engenharia atende fora de São Carlos?",
        r: "A atuação é concentrada em São Carlos, onde a empresa incorpora e constrói há 25 anos. Consultas de outras cidades podem ser feitas pelo WhatsApp de vendas." }
    ],
    cta: {
      titulo: "Fale com quem construiu o prédio",
      texto: "O time de vendas responde sobre documentação, prazo e unidades disponíveis em até um dia útil."
    },
    fontes: [
      "Lei 4.591/1964 (incorporação imobiliária)",
      "Lei 13.786/2018",
      "Código Civil, artigo 618",
      "ABNT NBR 15575 (desempenho de edificações habitacionais)",
      "CREA-SP",
      "Prefeitura Municipal de São Carlos",
      "Base de dados interna da Marins Engenharia"
    ]
  },

  {
    id: "apartamento-na-planta-sao-carlos",
    data: "30 de setembro de 2026",
    foto: "assets/img/blog/verticalizacao.jpg",
    fotoMini: "assets/img/blog/verticalizacao-mini.jpg",
    alt: "Vista aérea de avenida com prédios residenciais e comerciais",
    titulo: "Apartamento na planta em São Carlos: prazos e documentos",
    resumo: "Como funciona a compra na planta, o que o memorial descritivo precisa dizer e as etapas da obra até a entrega da chave.",
    seo: {
      kw: "apartamento na planta em São Carlos",
      meta: "Comprar apartamento na planta em São Carlos: memorial descritivo, etapas da obra, prazos, documentos e riscos que dá para reduzir antes de assinar.",
      categoria: "Compra de imóvel",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 30 de setembro de 2026"
    },
    resumoRapido: "Comprar apartamento na planta em São Carlos significa pagar durante a obra e receber a chave no fim dela. O que protege o comprador é o memorial de incorporação registrado, o memorial descritivo detalhando acabamentos, o cronograma com data de entrega e o acompanhamento do andamento da obra. Peça à construtora o cronograma da obra por escrito e o manual do proprietário na entrega das chaves.",
    intro: "Na planta, o comprador escolhe um apartamento que ainda não existe. O preço costuma ser menor que o do pronto e o pagamento se distribui ao longo da obra, mas a decisão depende de documentos, não de perspectiva artística. Abaixo estão as etapas, os papéis envolvidos e o que reduz risco em cada fase.",
    secoes: [
      {
        titulo: "O que você assina quando compra na planta",
        paragrafos: [
          "A compra na planta é uma promessa de compra e venda de unidade futura. O empreendimento precisa estar registrado no Cartório de Registro de Imóveis antes da primeira venda, conforme a Lei 4.591/1964, e o contrato deve trazer o quadro-resumo exigido pela Lei 13.786/2018, com preço total, forma de pagamento, prazo de entrega e consequências do atraso e da desistência.",
          "Guarde três documentos desde o início: contrato assinado, memorial descritivo e quadro de áreas da unidade. São eles que valem na vistoria, quando o apartamento fica pronto."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "O quadro-resumo fica na primeira página do contrato e precisa ser assinado separadamente. É onde aparecem, juntos, preço, prazo e multa." }
      },
      {
        titulo: "O memorial descritivo é o contrato do acabamento",
        paragrafos: [
          "O memorial descritivo lista o que será entregue em cada ambiente: tipo de piso, revestimento, esquadria, louças, metais, instalações e itens da área comum. Ele vale mais que o apartamento decorado, porque o decorado mostra móveis e objetos que não fazem parte do contrato.",
          "Ao ler o memorial, confira principalmente os pontos que custam caro para trocar depois."
        ],
        bullets: [
          "Instalação de gás, ponto de ar-condicionado e infraestrutura elétrica de cada cômodo.",
          "Tipo de esquadria e de vidro, que definem conforto térmico e acústico.",
          "Impermeabilização de áreas molhadas e da cobertura.",
          "Itens da área comum, incluindo elevador, gerador e vagas de garagem.",
          "Medição individual de água e de energia, que muda o valor do condomínio."
        ],
        callout: null
      },
      {
        titulo: "Da fundação à chave: como a obra avança",
        paragrafos: [
          "Um edifício residencial de médio porte em São Carlos costuma levar de 24 a 30 meses entre a fundação e o habite-se, variando com o número de pavimentos e com o tipo de fundação exigido pelo terreno. A tabela abaixo mostra o que acontece em cada etapa e o que o comprador recebe."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Os riscos reais e o que reduz cada um",
        paragrafos: [
          "O primeiro risco é o atraso. Ele diminui quando o contrato traz data exata, tolerância definida e multa, e quando a construtora tem histórico de obras concluídas na cidade.",
          "O segundo é a diferença entre o que foi vendido e o que é entregue. Ele diminui com memorial descritivo detalhado e vistoria feita item a item, com o memorial na mão, antes de assinar o termo de recebimento.",
          "O terceiro é financeiro: parcelas corrigidas por índice durante a obra e saldo final a financiar. Simule o saldo devedor na entrega antes de assinar, não durante a obra."
        ],
        bullets: [],
        callout: { tipo: "positivo", texto: "Combine no contrato como o andamento será informado: relatório por escrito, visita agendada ou canal direto com o time de vendas." }
      }
    ],
    tabela: {
      titulo: "Etapas da obra e o que o comprador recebe",
      colunas: ["Etapa", "O que acontece", "O que você recebe"],
      linhas: [
        ["Lançamento", "Registro do memorial de incorporação e abertura das vendas", "Contrato, memorial descritivo e quadro de áreas"],
        ["Fundação", "Sondagem do terreno, estacas e blocos", "Primeiros relatórios de andamento"],
        ["Estrutura", "Pilares, lajes e alvenaria, pavimento a pavimento", "Percentual executado atualizado"],
        ["Acabamento", "Revestimentos, esquadrias, instalações e pintura", "Visita técnica agendada"],
        ["Entrega", "Habite-se, vistoria e termo de recebimento", "Chave, manual do proprietário e garantias"]
      ],
      destaque: null
    },
    faq: [
      { p: "Quanto tempo leva para receber um apartamento na planta em São Carlos?",
        r: "Entre 24 e 30 meses, contados do início da obra, para edifícios residenciais de médio porte. O contrato pode prever até 180 dias de tolerância, conforme a Lei 13.786/2018." },
      { p: "Posso desistir da compra depois de assinar?",
        r: "Sim, com as consequências previstas no contrato e na Lei 13.786/2018, que define percentuais de retenção. Leia o quadro-resumo antes de assinar, porque é ali que esses valores aparecem." },
      { p: "O apartamento decorado é igual ao que será entregue?",
        r: "Não necessariamente. O que vale é o memorial descritivo. Móveis, objetos e, em alguns casos, revestimentos do decorado não fazem parte do contrato." },
      { p: "Como acompanho a obra do apartamento que comprei?",
        r: "Pelo contato direto com o time de vendas da Marins, que informa a etapa da obra e agenda visitas ao canteiro quando é seguro." }
    ],
    cta: {
      titulo: "Consulte as unidades disponíveis",
      texto: "Envie uma mensagem para saber quais apartamentos estão à venda e receber o memorial descritivo completo."
    },
    fontes: [
      "Lei 4.591/1964 (incorporação imobiliária)",
      "Lei 13.786/2018 (quadro-resumo e distrato)",
      "ABNT NBR 15575 (desempenho de edificações habitacionais)",
      "Código Civil, artigo 618",
      "Prefeitura Municipal de São Carlos",
      "Base de dados interna da Marins Engenharia"
    ]
  },

  {
    id: "onde-morar-sao-carlos",
    data: "30 de setembro de 2026",
    foto: "assets/img/blog/crescimento-urbano.jpg",
    fotoMini: "assets/img/blog/crescimento-urbano-mini.jpg",
    alt: "Vista aérea de São Carlos com rodovia, bairros residenciais e área verde",
    titulo: "Onde morar em São Carlos: guia de regiões para quem compra",
    resumo: "Proximidade das universidades, deslocamento diário, entorno e o que olhar no prédio antes de decidir a região.",
    seo: {
      kw: "onde morar em São Carlos",
      meta: "Onde morar em São Carlos: como pesar proximidade das universidades, deslocamento, entorno e qualidade do prédio antes de comprar o apartamento.",
      categoria: "Guia da cidade",
      leitura: "4 min de leitura",
      atualizado: "Atualizado em 30 de setembro de 2026"
    },
    resumoRapido: "A escolha de onde morar em São Carlos costuma se resolver em três perguntas: quanto tempo por dia você quer gastar no deslocamento, se a rotina gira em torno das universidades ou do centro, e se o prédio segue a norma de desempenho da ABNT. Os edifícios da Marins Engenharia ficam nas regiões da Vila Prado, do centro e do entorno da USP São Carlos, em ruas com comércio de bairro e linhas de ônibus.",
    intro: "Em uma cidade de porte médio, a distância entre dois extremos raramente passa de meia hora de carro. Isso faz a escolha do bairro parecer pouco importante, até a rotina começar. Trajeto diário, silêncio à noite e comércio na quadra pesam mais na convivência do que a metragem do apartamento.",
    secoes: [
      {
        titulo: "Comece pelo trajeto, não pelo bairro",
        paragrafos: [
          "Antes de comparar regiões, some o tempo que a casa vai consumir por dia: ida e volta do trabalho, escola das crianças, academia, supermercado. Quinze minutos a mais em cada trecho viram mais de dez horas por mês.",
          "Faça o trajeto no horário real, em um dia útil comum. O mesmo percurso muda de figura entre sete e nove da manhã, principalmente nos acessos às rodovias e nas vias próximas às universidades."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Perto da universidade ou perto do centro",
        paragrafos: [
          "São Carlos tem duas universidades públicas, USP e UFSCar, além de instituições privadas e de um polo de tecnologia. Isso cria duas lógicas de moradia. Perto dos campi, a procura por locação é constante e o perfil do entorno é mais jovem, o que interessa a quem compra para investir.",
          "Na região central e no seu entorno imediato, o ganho é de serviços: bancos, comércio de rua, Santa Casa e escolas a distância curta. É a escolha mais comum de quem compra para morar e quer resolver o dia a dia a pé."
        ],
        bullets: [],
        callout: { tipo: "info", texto: "Comprar para investir e comprar para morar levam a bairros diferentes. Defina o objetivo antes de visitar apartamentos, porque ele muda a lista de regiões." }
      },
      {
        titulo: "O que olhar no entorno antes de fechar",
        paragrafos: [
          "Boa parte do que incomoda depois é visível na primeira visita, desde que você saiba o que procurar. A tabela abaixo reúne os critérios que mais aparecem em reclamação de morador e como checar cada um."
        ],
        bullets: [],
        callout: null
      },
      {
        titulo: "Prédio novo e prédio antigo não entregam a mesma coisa",
        paragrafos: [
          "Desde 2013 está em vigor a ABNT NBR 15575, norma de desempenho que define requisitos de conforto térmico, conforto acústico, durabilidade e segurança para edificações habitacionais. Prédios projetados depois dela costumam ter isolamento e instalações em outro patamar.",
          "Some a isso a acessibilidade prevista na ABNT NBR 9050 nas áreas comuns, a medição individual de água e de energia, que muda o valor do condomínio, e a infraestrutura elétrica preparada para ar-condicionado e internet. São itens caros de corrigir em prédio antigo."
        ],
        bullets: [
          "Peça a ata da última assembleia para ver obras pendentes e inadimplência do condomínio.",
          "Verifique a existência de medidores individuais de água e de gás encanado.",
          "Confira a posição do sol no apartamento em uma visita à tarde.",
          "Pergunte quantas vagas de garagem pertencem à unidade e se são demarcadas."
        ],
        callout: null
      }
    ],
    tabela: {
      titulo: "Critérios de entorno e como checar cada um",
      colunas: ["Critério", "Por que importa", "Como checar"],
      linhas: [
        ["Ruído noturno", "Define o sono em noites de semana", "Visitar a rua entre 22h e 23h"],
        ["Comércio de bairro", "Resolve o dia a dia sem carro", "Caminhar quatro quadras ao redor"],
        ["Transporte público", "Reduz o custo fixo da família", "Conferir as linhas e a frequência no ponto mais próximo"],
        ["Fluxo de veículos", "Afeta ruído, poeira e segurança", "Passar no horário de pico"],
        ["Serviços de saúde", "Conta em urgência", "Medir a distância até a Santa Casa e até a UPA mais próxima"],
        ["Onde ficam os edifícios da Marins", "Regiões da Vila Prado, do centro e do entorno da USP São Carlos", "Visitar os prédios entregues na Rua Padre Teixeira e na Rua São Joaquim"]
      ],
      destaque: 5
    },
    faq: [
      { p: "Qual região de São Carlos é melhor para investir em locação?",
        r: "As áreas próximas à USP e à UFSCar mantêm procura constante por causa do calendário acadêmico. Para locação por temporada, a proximidade do centro também pesa." },
      { p: "Vale a pena morar perto do centro de São Carlos?",
        r: "Vale para quem quer resolver serviços a pé e reduzir o uso do carro. O custo é a convivência com o fluxo de veículos e com o ruído do comércio durante o dia." },
      { p: "Prédio novo tem condomínio mais caro?",
        r: "Não necessariamente. Medição individual de água e de energia, equipamentos novos e área comum enxuta costumam compensar o custo de operação." },
      { p: "A Marins Engenharia tem apartamentos disponíveis em qual região?",
        r: "Os edifícios ficam nas regiões da Vila Prado, do centro e do entorno da USP São Carlos. A disponibilidade atual pode ser consultada pelo WhatsApp de vendas." }
    ],
    cta: {
      titulo: "Conheça os edifícios da Marins",
      texto: "Agende uma visita aos prédios entregues em São Carlos e conheça as unidades disponíveis."
    },
    fontes: [
      "ABNT NBR 15575 (desempenho de edificações habitacionais)",
      "ABNT NBR 9050 (acessibilidade)",
      "Prefeitura Municipal de São Carlos",
      "Base de dados interna da Marins Engenharia"
    ]
  }
];
